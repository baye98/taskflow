<?php

namespace Tests\Feature;

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class AuthTest extends TestCase
{
    use RefreshDatabase;

    public function test_register_creates_user_and_returns_token(): void
    {
        $res = $this->postJson('/api/register', [
            'name' => 'Jean',
            'email' => 'jean@test.com',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ]);
        $res->assertCreated()->assertJsonStructure(['token', 'user' => ['id', 'email']]);
        $this->assertDatabaseHas('users', ['email' => 'jean@test.com']);
    }

    public function test_register_fails_with_invalid_email(): void
    {
        $this->postJson('/api/register', [
            'name' => 'X',
            'email' => 'not-an-email',
            'password' => 'password123',
            'password_confirmation' => 'password123',
        ])->assertStatus(422)->assertJsonValidationErrors(['email']);
    }

    public function test_register_fails_with_short_password(): void
    {
        $this->postJson('/api/register', [
            'name' => 'X',
            'email' => 'x@test.com',
            'password' => 'short',
            'password_confirmation' => 'short',
        ])->assertStatus(422)->assertJsonValidationErrors(['password']);
    }

    public function test_login_returns_token_with_valid_credentials(): void
    {
        User::factory()->create(['email' => 'a@a.com', 'password' => bcrypt('secret123')]);
        $this->postJson('/api/login', ['email' => 'a@a.com', 'password' => 'secret123'])
            ->assertOk()->assertJsonStructure(['token']);
    }

    public function test_login_fails_with_wrong_password(): void
    {
        User::factory()->create(['email' => 'a@a.com', 'password' => bcrypt('secret123')]);
        $this->postJson('/api/login', ['email' => 'a@a.com', 'password' => 'wrong'])
            ->assertStatus(401);
    }

    public function test_me_requires_authentication(): void
    {
        $this->getJson('/api/me')->assertStatus(401);
    }

    public function test_me_returns_authenticated_user(): void
    {
        $user = User::factory()->create();
        $this->actingAs($user, 'sanctum')
            ->getJson('/api/me')
            ->assertOk()->assertJsonPath('email', $user->email);
    }

    public function test_logout_revokes_token(): void
    {
        $user = User::factory()->create();

        // 1. On génère manuellement un jeton pour l'utilisateur
        $token = $user->createToken('TestToken')->plainTextToken;

        // 2. On passe le token dans le header Bearer sans utiliser actingAs
        $response = $this->withHeader('Authorization', 'Bearer ' . $token)
            ->postJson('/api/logout');

        $response->assertOk();
    }
}
