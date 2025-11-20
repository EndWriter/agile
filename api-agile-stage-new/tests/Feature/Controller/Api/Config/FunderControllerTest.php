<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Funder;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class FunderControllerTest extends TestCase
{
    /**
     * Inital configuration before each test
     */
    public function setUp(): void
    {
        parent::setUp();

        // Get an admin user
        $user =  User::get()->where('last_name', '=', 'derr')->first();

        Sanctum::actingAs(
            $user,
            ['*'] // optional abilities
        );

        // Create test data
        Funder::factory()->create([
            'name' => 'Titre Pro : Titre Professionnel',
        ]);

        // Use the factory to insert it
        Funder::factory()->create([
            'name' => 'RNCP : Répertoire National des Certifications Professionnelles',
        ]);
    }

    /**
     * Get all the certification types
     */
    public function test_get_funders_returns_all_types()
    {

        // Find number before asset
        $previousCount =  Funder::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/funders');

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
     * Create a new funder with valid data
     */
    public function test_create_funders_with_valid_data()
    {
        $data = [
            'name' => 'Add funder',
        ];

        $response = $this->postJson('/api/config/funders/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Funder created successfully',
                'content' => [
                    'name' => 'Add funder',
                ]
            ]);

        $this->assertDatabaseHas('funders', [
            'name' => 'Add funder',
        ]);
    }

    /**
     * Create a new funder with invalid data
     */
    public function test_create_funders_with_invalid_data()
    {
        $data = [
            'name' => '', // Nom 
        ];

        $response = $this->postJson('/api/config/funders/create', $data);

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
     * Update a funder with valid data
     */
    public function test_update_funders_with_valid_data()
    {
        $funder = Funder::first();

        $data = [
            'name' => 'Nouveau nom de funder',
        ];

        $response = $this->postJson("/api/config/funders/update/{$funder->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Funder updated successfully',
                'content' => [
                    'id' => $funder->id,
                    'name' => 'Nouveau nom de funder',
                ]
            ]);

        $this->assertDatabaseHas('funders', [
            'id' => $funder->id,
            'name' => 'Nouveau nom de funder',
        ]);
    }

    /**
     * Update a funder with invalid data
     */
    public function test_update_funders_with_invalid_data()
    {
        $funder = Funder::first();

        $data = [
            'name' => '',
        ];

        $response = $this->postJson("/api/config/funders/update/{$funder->id}", $data);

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
     * Delete an existing funder
     */
    public function test_delete_existing_funders()
    {
        $funder = Funder::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/funders/delete/{$funder->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Funder deleted successfully'
            ]);

        $this->assertDatabaseMissing('funders', [
            'id' => $funder->id
        ]);
    }

    /**
     * Delete a non existing funder
     */
    public function test_delete_nonexistent_funders()
    {
        $response = $this->deleteJson('/api/config/funders/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Funder not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_funders_performance()
    {
        // Créer beaucoup de données pour tester les performances
        Funder::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/funders');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
