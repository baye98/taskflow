<?php
namespace Tests\Feature;

use App\Models\Task;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class TaskTest extends TestCase {
    use RefreshDatabase;

    public function test_authenticated_user_can_create_a_task(): void {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum')
            ->postJson('/api/tasks', [
                'title' => 'Rendre le rapport',
                'priority' => 'high',
                'status' => 'todo',
                'due_date' => now()->addDays(3)->toDateString(),
            ])
            ->assertCreated()
            ->assertJsonPath('title', 'Rendre le rapport');

        $this->assertDatabaseHas('tasks', ['title' => 'Rendre le rapport', 'user_id' => $user->id]);
    }

    public function test_creating_a_task_requires_a_title(): void {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum')
            ->postJson('/api/tasks', ['priority' => 'low'])
            ->assertStatus(422)
            ->assertJsonValidationErrors(['title']);
    }

    public function test_user_only_sees_their_own_tasks(): void {
        $userA = User::factory()->create();
        $userB = User::factory()->create();
        Task::factory()->count(2)->create(['user_id' => $userA->id]);
        Task::factory()->count(3)->create(['user_id' => $userB->id]);

        $this->actingAs($userA, 'sanctum')
            ->getJson('/api/tasks')
            ->assertOk()
            ->assertJsonCount(2);
    }

    public function test_user_cannot_update_someone_elses_task(): void {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($intruder, 'sanctum')
            ->putJson("/api/tasks/{$task->id}", ['title' => 'Piraté'])
            ->assertStatus(403);
    }

    public function test_user_cannot_delete_someone_elses_task(): void {
        $owner = User::factory()->create();
        $intruder = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $owner->id]);

        $this->actingAs($intruder, 'sanctum')
            ->deleteJson("/api/tasks/{$task->id}")
            ->assertStatus(403);

        $this->assertDatabaseHas('tasks', ['id' => $task->id]);
    }

    public function test_toggle_switches_status_between_todo_and_done(): void {
        $user = User::factory()->create();
        $task = Task::factory()->create(['user_id' => $user->id, 'status' => 'todo']);

        $this->actingAs($user, 'sanctum')
            ->patchJson("/api/tasks/{$task->id}/toggle")
            ->assertOk()
            ->assertJsonPath('status', 'done');
    }

    public function test_alerts_endpoint_counts_overdue_tasks(): void {
        $user = User::factory()->create();
        Task::factory()->create(['user_id' => $user->id, 'due_date' => now()->subDays(2), 'status' => 'todo']);
        Task::factory()->create(['user_id' => $user->id, 'due_date' => now()->addDays(2), 'status' => 'todo']);

        $this->actingAs($user, 'sanctum')
            ->getJson('/api/tasks/alerts')
            ->assertOk()
            ->assertJsonPath('overdue', 1);
    }
}
