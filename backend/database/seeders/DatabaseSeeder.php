<?php
namespace Database\Seeders;

use App\Models\Task;
use App\Models\User;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder {
    public function run(): void {
        $user = User::updateOrCreate(
            ['email' => 'demo@taskflow.app'],
            ['name' => 'Utilisateur Démo', 'password' => 'password']
        );

        Task::firstOrCreate(['user_id' => $user->id, 'title' => 'Préparer la réunion'], [
            'description' => 'Ordre du jour + slides',
            'priority' => 'high',
            'status' => 'in_progress',
            'due_date' => now()->addDay()->toDateString(),
        ]);

        Task::firstOrCreate(['user_id' => $user->id, 'title' => 'Faire les courses'], [
            'priority' => 'low',
            'status' => 'todo',
            'due_date' => now()->subDays(2)->toDateString(),
        ]);

        Task::firstOrCreate(['user_id' => $user->id, 'title' => 'Rendre le rapport DSF'], [
            'priority' => 'medium',
            'status' => 'todo',
            'due_date' => now()->toDateString(),
        ]);
    }
}
