<?php

namespace Tests\Config;

use App\Models\CertificationType;
use App\Models\User;
use App\Models\UserRight;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class CertificationTypeControllerTest extends TestCase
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
        CertificationType::factory()->create([
            'name' => 'Titre Pro : Titre Professionnel',
            'code' => 'TP'
        ]);

        // Use the factory to insert it
        CertificationType::factory()->create([
            'name' => 'RNCP : Répertoire National des Certifications Professionnelles',
            'code' => 'RNCP'
        ]);
    }

    /**
     * Get all the certification types
     */
    public function test_get_certification_types_returns_all_types()
    {

        // Find number before asset
        $previousCount =  CertificationType::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/certification_types');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'name',
                        'code',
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
     * Create a new certification type with valid data
     */
    public function test_create_certification_type_with_valid_data()
    {
        $data = [
            'name' => 'Certification CQP',
            'code' => 'CQP'
        ];

        $response = $this->postJson('/api/config/certification_types/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'CertificationType created successfully',
                'content' => [
                    'name' => 'Certification CQP',
                    'code' => 'CQP'
                ]
            ]);

        $this->assertDatabaseHas('certification_types', [
            'name' => 'Certification CQP',
            'code' => 'CQP'
        ]);
    }

    /**
     * Create a new certification type with invalid data
     */
    public function test_create_certification_type_with_invalid_data()
    {
        $data = [
            'name' => '', // Nom vide
            'code' => ''  // Code vide
        ];

        $response = $this->postJson('/api/config/certification_types/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'code'
                ]
            ]);
    }

    /**
     * Update a certification type with valid data
     */
    public function test_update_certification_type_with_valid_data()
    {
        $certificationType = CertificationType::first();

        $data = [
            'name' => 'Nouveau nom de certification',
            'code' => 'NOUVEAU'
        ];

        $response = $this->postJson("/api/config/certification_types/update/{$certificationType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'CertificationType updated successfully',
                'content' => [
                    'id' => $certificationType->id,
                    'name' => 'Nouveau nom de certification',
                    'code' => 'NOUVEAU'
                ]
            ]);

        $this->assertDatabaseHas('certification_types', [
            'id' => $certificationType->id,
            'name' => 'Nouveau nom de certification',
            'code' => 'NOUVEAU'
        ]);
    }

    /**
     * Update a certification type with invalid data
     */
    public function test_update_certification_type_with_invalid_data()
    {
        $certificationType = CertificationType::first();

        $data = [
            'name' => '',
            'code' => ''
        ];

        $response = $this->postJson("/api/config/certification_types/update/{$certificationType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'code'
                ]
            ]);
    }


    /**
     * Delete an existing certification type
     */
    public function test_delete_existing_certification_type()
    {
        $certificationType = CertificationType::first();

        $response = $this->deleteJson("/api/config/certification_types/delete/{$certificationType->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'CertificationType deleted successfully'
            ]);

        $this->assertDatabaseMissing('certification_types', [
            'id' => $certificationType->id
        ]);
    }

    /**
     * Delete a non existing certification type
     */
    public function test_delete_nonexistent_certification_type()
    {
        $response = $this->deleteJson('/api/config/certification_types/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'CertificationType not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_certification_types_performance()
    {
        // Créer beaucoup de données pour tester les performances
        CertificationType::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/certification_types');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
