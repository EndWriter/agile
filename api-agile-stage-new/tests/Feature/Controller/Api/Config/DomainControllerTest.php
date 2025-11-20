<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Domain;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Illuminate\Http\UploadedFile;
use Intervention\Image\Laravel\Facades\Image;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class DomainControllerTest extends TestCase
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
        Domain::factory()->create([
            'name' => 'Langues',
            'code' => 'LNG',
        ]);

        // Use the factory to insert it
        Domain::factory()->create([
            'name' => 'Informatique',
            'code' => 'INF',
        ]);
    }

    /**
     * Get all the domains
     */
    public function test_get_domains_returns_all_subdomains()
    {
        // Find number before assert
        $previousCount = Domain::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/domains');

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
     * Create a new domain with valid data
     */
    public function test_create_domain_with_valid_data()
    {

        $data = [
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ];
        $response = $this->post('/api/config/domains/create', $data);


        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Domain created successfully',
                'content' => [
                    'name' => 'Intelligence Artificielle',
                    'code' => 'IA',
                ]
            ]);

        $this->assertDatabaseHas('domains', [
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ]);
    }

    /**
     * Create a new domain with invalid data
     */
    public function test_create_domain_with_invalid_data()
    {
        $data = [
            'name' => '',
            'code' => '',
        ];

        $response = $this->postJson('/api/config/domains/create', $data);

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
     * Update a logo domain with valid data
     */
    public function test_update_logo_domain_with_valid_data()
    {
        $domain = Domain::first();

        $file = UploadedFile::fake()->image('logo.png');

        $data = [
            'logo' => $file
        ];

        $response = $this->post("/api/config/domains/update/{$domain->id}", $data);

        $file = Image::read($file)
            ->encode()->toDataUri();

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Domain updated successfully',
                'content' => [
                    'id' => $domain->id,
                    'name' => $domain->name,
                    'code' => $domain->code,
                    'logo' => $file
                ]
            ]);

        $this->assertDatabaseHas('domains', [
            'id' => $domain->id,
            'name' => $domain->name,
            'code' => $domain->code,
            'logo' => $file
        ]);
    }

    /**
     * Update a logo domain with invalid data
     */
    public function test_update_logo_domain_with_invalid_data()
    {
        $domain = Domain::first();

        // Simulate a .exe to show the verification
        $file =  UploadedFile::fake()->create('installer.exe', 1000, 'application/octet-stream');

        $data = [
            'logo' => $file
        ];

        $response = $this->post("/api/config/domains/update/{$domain->id}", $data);


        $response->assertStatus(400)
            ->assertJson([
                'status' => 400,
                'message' => 'Invalid file upload.'
            ]);
    }


    /**
     * Update a domain with valid data
     */
    public function test_update_domain_with_valid_data()
    {
        $domain = Domain::first();

        $data = [
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ];

        $response = $this->post("/api/config/domains/update/{$domain->id}", $data);


        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Domain updated successfully',
                'content' => [
                    'id' => $domain->id,
                    'name' => 'Intelligence Artificielle',
                    'code' => 'IA',
                ]
            ]);

        $this->assertDatabaseHas('domains', [
            'id' => $domain->id,
            'name' => 'Intelligence Artificielle',
            'code' => 'IA',
        ]);
    }

    /**
     * Update a domain with invalid data
     */
    public function test_update_domain_with_invalid_data()
    {
        $domain = Domain::first();

        $data = [
            'name' => []
        ];

        $response = $this->post("/api/config/domains/update/{$domain->id}", $data);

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
     * Delete an existing domain
     */
    public function test_delete_existing_domain()
    {
        $domain = Domain::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/domains/delete/{$domain->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Domain deleted successfully'
            ]);

        $this->assertDatabaseMissing('domains', [
            'id' => $domain->id
        ]);
    }

    /**
     * Delete a non existing domain
     */
    public function test_delete_nonexistent_domain()
    {
        $response = $this->deleteJson('/api/config/domains/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Domain not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_domains_performance()
    {
        // Créer beaucoup de données pour tester les performances
        Domain::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/domains');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
