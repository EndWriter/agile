<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Certifier;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CertifierControllerTest extends TestCase
{
    /**
     * Initial configuration before each test
     */
    public function setUp(): void
    {
        parent::setUp();

        // Get an admin user
        $user = User::get()->where('last_name', '=', 'derr')->first();

        Sanctum::actingAs(
            $user,
            ['*'] // optional abilities
        );

        // Create test data
        Certifier::factory()->create([
            'name' => 'France Compétences',
        ]);

        // Use the factory to insert it
        Certifier::factory()->create([
            'name' => 'Ministère de l\'Éducation Nationale',
        ]);
    }

    /**
     * Get all the certifiers
     */
    public function test_get_certifiers_returns_all_certifiers()
    {
        // Find number before assert
        $previousCount = Certifier::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/certifiers');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'name',
                    ]
                ]
            ])
            ->assertJson([
                'status' => 200,
                'message' => 'request validated'
            ]);

        $this->assertCount($previousCount, $response->json('content'));
    }

    /**
     * Create a new certifier with valid data
     */
    public function test_create_certifiers_with_valid_data()
    {
        $data = [
            'name' => 'Add certifier',
        ];

        $response = $this->postJson('/api/config/certifiers/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Certifier created successfully',
                'content' => [
                    'name' => 'Add certifier',
                ]
            ]);

        $this->assertDatabaseHas('certifiers', [
            'name' => 'Add certifier',
        ]);
    }

    /**
     * Create a new certifier with invalid data
     */
    public function test_create_certifiers_with_invalid_data()
    {
        $data = [
            'name' => '', // Nom
        ];

        $response = $this->postJson('/api/config/certifiers/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                ]
            ]);
    }

    /**
     * Update a certifier with valid data
     */
    public function test_update_certifiers_with_valid_data()
    {
        $certifier = Certifier::first();

        $data = [
            'name' => 'Nouveau nom de certifier',
        ];

        $response = $this->postJson("/api/config/certifiers/update/{$certifier->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Certifier updated successfully',
                'content' => [
                    'id' => $certifier->id,
                    'name' => 'Nouveau nom de certifier',
                ]
            ]);

        $this->assertDatabaseHas('certifiers', [
            'id' => $certifier->id,
            'name' => 'Nouveau nom de certifier',
        ]);
    }

    /**
     * Update a certifier with invalid data
     */
    public function test_update_certifiers_with_invalid_data()
    {
        $certifier = Certifier::first();

        $data = [
            'name' => '',
        ];

        $response = $this->postJson("/api/config/certifiers/update/{$certifier->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                ]
            ]);
    }

    /**
     * Delete an existing certifier
     */
    public function test_delete_existing_certifiers()
    {
        $certifier = Certifier::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/certifiers/delete/{$certifier->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Certifier deleted successfully'
            ]);

        $this->assertDatabaseMissing('certifiers', [
            'id' => $certifier->id
        ]);
    }

    /**
     * Delete a non existing certifier
     */
    public function test_delete_nonexistent_certifiers()
    {
        $response = $this->deleteJson('/api/config/certifiers/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Certifier not found'
            ]);
    }

    /**
     * Performance check
     */
    public function test_get_certifiers_performance()
    {
        // Créer beaucoup de données pour tester les performances
        Certifier::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/certifiers');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
