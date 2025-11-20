<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\SubDomain;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SubDomainControllerTest extends TestCase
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
        SubDomain::factory()->create([
            'name' => 'Langues',
            'code' => 'LNG',
        ]);

        // Use the factory to insert it
        SubDomain::factory()->create([
            'name' => 'Informatique',
            'code' => 'INF',
        ]);
    }

    /**
     * Get all the subdomains
     */
    public function test_get_subdomains_returns_all_subdomains()
    {
        // Find number before assert
        $previousCount = SubDomain::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/sub_domains');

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
     * Create a new subdomain with valid data
     */
    public function test_create_subdomain_with_valid_data()
    {
        $data = [
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ];

        $response = $this->postJson('/api/config/sub_domains/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'SubDomain created successfully',
                'content' => [
                    'name' => 'Intelligence Artificielle',
                    'code' => 'IA',
                ]
            ]);

        $this->assertDatabaseHas('sub_domains', [
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ]);
    }

    /**
     * Create a new subdomain with invalid data
     */
    public function test_create_subdomain_with_invalid_data()
    {
        $data = [
            'name' => '',
            'code' => '',
        ];

        $response = $this->postJson('/api/config/sub_domains/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'code',
                ]
            ]);
    }

    /**
     * Update a subdomain with valid data
     */
    public function test_update_subdomain_with_valid_data()
    {
        $subdomain = SubDomain::first();

        $data = [
            'name' => 'Bureautique',
            'code' => 'BUR',
        ];

        $response = $this->postJson("/api/config/sub_domains/update/{$subdomain->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'SubDomain updated successfully',
                'content' => [
                    'id' => $subdomain->id,
                    'name' => 'Bureautique',
                    'code' => 'BUR',
                ]
            ]);

        $this->assertDatabaseHas('sub_domains', [
            'id' => $subdomain->id,
            'name' => 'Bureautique',
            'code' => 'BUR',
        ]);
    }

    /**
     * Update a subdomain with invalid data
     */
    public function test_update_subdomain_with_invalid_data()
    {
        $subdomain = SubDomain::first();

        $data = [
            'name' => '',
            'code' => '',
        ];

        $response = $this->postJson("/api/config/sub_domains/update/{$subdomain->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'code',
                ]
            ]);
    }

    /**
     * Delete an existing subdomain
     */
    public function test_delete_existing_subdomain()
    {
        $subdomain = SubDomain::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/sub_domains/delete/{$subdomain->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Subdomain deleted successfully'
            ]);

        $this->assertDatabaseMissing('sub_domains', [
            'id' => $subdomain->id
        ]);
    }

    /**
     * Delete a non existing subdomain
     */
    public function test_delete_nonexistent_subdomain()
    {
        $response = $this->deleteJson('/api/config/sub_domains/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Subdomain not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_subdomains_performance()
    {
        // Créer beaucoup de données pour tester les performances
        SubDomain::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/sub_domains');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
