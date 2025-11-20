<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Partner;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class PartnerControllerTest extends TestCase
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
        Partner::factory()->create([
            'name' => 'Titre Pro : Titre Professionnel',
        ]);

        // Use the factory to insert it
        Partner::factory()->create([
            'name' => 'RNCP : Répertoire National des Certifications Professionnelles',
        ]);
    }

    /**
     * Get all the certification types
     */
    public function test_get_partners_returns_all_types()
    {

        // Find number before asset
        $previousCount =  Partner::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/partners');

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
     * Create a new partner with valid data
     */
    public function test_create_partners_with_valid_data()
    {
        $data = [
            'name' => 'Add partner',
        ];

        $response = $this->postJson('/api/config/partners/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Partner created successfully',
                'content' => [
                    'name' => 'Add partner',
                ]
            ]);

        $this->assertDatabaseHas('partners', [
            'name' => 'Add partner',
        ]);
    }

    /**
     * Create a new partner with invalid data
     */
    public function test_create_partners_with_invalid_data()
    {
        $data = [
            'name' => '', // Nom 
        ];

        $response = $this->postJson('/api/config/partners/create', $data);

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
     * Update a partner with valid data
     */
    public function test_update_partners_with_valid_data()
    {
        $partner = Partner::first();

        $data = [
            'name' => 'Nouveau nom de partner',
        ];

        $response = $this->postJson("/api/config/partners/update/{$partner->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Partner updated successfully',
                'content' => [
                    'id' => $partner->id,
                    'name' => 'Nouveau nom de partner',
                ]
            ]);

        $this->assertDatabaseHas('partners', [
            'id' => $partner->id,
            'name' => 'Nouveau nom de partner',
        ]);
    }

    /**
     * Update a partner with invalid data
     */
    public function test_update_partners_with_invalid_data()
    {
        $partner = Partner::first();

        $data = [
            'name' => '',
        ];

        $response = $this->postJson("/api/config/partners/update/{$partner->id}", $data);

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
     * Delete an existing partner
     */
    public function test_delete_existing_partners()
    {
        $partner = Partner::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/partners/delete/{$partner->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Partner deleted successfully'
            ]);

        $this->assertDatabaseMissing('partners', [
            'id' => $partner->id
        ]);
    }

    /**
     * Delete a non existing partner
     */
    public function test_delete_nonexistent_partners()
    {
        $response = $this->deleteJson('/api/config/partners/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Partner not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_partners_performance()
    {
        // Créer beaucoup de données pour tester les performances
        Partner::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/partners');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
