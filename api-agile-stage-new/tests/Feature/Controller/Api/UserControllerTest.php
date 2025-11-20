<?php

namespace Controller\Api;

use App\Models\User;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class UserControllerTest extends TestCase
{
    protected TestResponse $tokens;

    protected $headers;

    public function setUp(): void
    {
        parent::setUp();
        $this->tokens = $this->login();
        $this->headers = $this->withHeaders([
            'Authorization' => 'Bearer ' . $this->tokens->json('token')
        ]);
    }

    public function testStore(): void
    {
        $response = $this->headers->postJson('/api/users/', [
                'first_name' => 'John',
                'last_name' => 'Doe',
                'email' => 'user@test.com',
            ]
        );

        $response->assertStatus(201);
    }

    public function testUpdate(): void
    {
        $user = User::first();

        $response = $this->headers->putJson('/api/users/' . $user->id, [
                'first_name' => 'John',
                'last_name' => 'Doe',
                'email' => 'user@test.com',
            ]
        );

        $response->assertStatus(200);

        $userUpdated = User::find($user->id);

        $this->assertNotEquals($user->email, $userUpdated->email);
    }

    public function testDestroy(): void
    {
        User::factory()->create();

        $response = $this->headers->deleteJson('/api/users/2');

        $response->assertStatus(204);

        $userDeleted = User::find(2);

        $this->assertNull($userDeleted);
    }

    public function testShow(): void
    {
        $user = User::first();

        $response = $this->headers->getJson('/api/users/' . $user->id);

        $response->assertStatus(200);

        $response->assertJson([
            'id' => $user->id,
            'first_name' => $user->first_name,
            'last_name' => $user->last_name,
            'email' => $user->email,
        ]);
    }

    public function testStoreWithEmailExist(): void
    {
        $user = User::first();

        $response = $this->headers->postJson('/api/users/', [
                'first_name' => 'John',
                'last_name' => 'Doe',
                'email' => $user->email,
            ]
        );

        $response->assertStatus(409);
    }

    public function testUpdateUserNotFound(): void
    {
        $response = $this->headers->putJson('/api/users/999', [
                'first_name' => 'John',
                'last_name' => 'Doe',
                'email' => 'user@test.com',
            ]
        );

        $response->assertStatus(404);
    }
}
