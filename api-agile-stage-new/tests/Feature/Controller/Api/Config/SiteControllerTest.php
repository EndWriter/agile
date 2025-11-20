<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Site;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class SiteControllerTest extends TestCase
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

        // Create test data - regular sites
        Site::factory()->create([
            'name' => 'Site Lyon',
            'adress' => '10 place Bellecour',
            'is_admin' => false,
        ]);

        Site::factory()->create([
            'name' => 'Site Bordeaux',
            'adress' => '45 cours de l\'Intendance',
            'is_admin' => false,
        ]);

        // Create test data - admin sites
        Site::factory()->create([
            'name' => 'Site Administratif Paris',
            'adress' => '123 rue de Rivoli',
            'is_admin' => true,
        ]);

        Site::factory()->create([
            'name' => 'Site Administratif Marseille',
            'adress' => '5 rue de la Canebière',
            'is_admin' => true,
        ]);
    }

    /**
     * Get all regular sites (non-admin)
     */
    public function test_get_sites_returns_all_non_admin_sites()
    {
        // Find number of non-admin sites before assert
        $previousCount = Site::where('is_admin', false)->count();

        // Fetch the sites
        $response = $this->getJson('/api/config/sites');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'name',
                        'adress',
                        'is_admin',
                    ]
                ]
            ])
            ->assertJson([
                'status' => 200,
                'message' => 'request validated'
            ]);

        $this->assertCount($previousCount, $response->json('content'));

        // Verify all returned sites are non-admin
        foreach ($response->json('content') as $site) {
            $this->assertFalse($site['is_admin']);
        }
    }

    /**
     * Get all admin sites
     */
    public function test_get_admin_sites_returns_all_admin_sites()
    {
        // Find number of admin sites before assert
        $previousCount = Site::where('is_admin', true)->count();

        // Fetch the admin sites
        $response = $this->getJson('/api/config/admin_sites');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'name',
                        'adress',
                        'is_admin',
                    ]
                ]
            ])
            ->assertJson([
                'status' => 200,
                'message' => 'request validated'
            ]);

        $this->assertCount($previousCount, $response->json('content'));

        // Verify all returned sites are admin
        foreach ($response->json('content') as $site) {
            $this->assertTrue($site['is_admin']);
        }
    }

    /**
     * Create a new regular site with valid data
     */
    public function test_create_site_with_valid_data()
    {
        $data = [
            'name' => 'Site Toulouse',
            'adress' => '1 place du Capitole',
        ];

        $response = $this->postJson('/api/config/sites/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Site created successfully',
                'content' => [
                    'name' => 'Site Toulouse',
                    'adress' => '1 place du Capitole',
                    'is_admin' => false,
                ]
            ]);

        $this->assertDatabaseHas('sites', [
            'name' => 'Site Toulouse',
            'adress' => '1 place du Capitole',
            'is_admin' => false,
        ]);
    }

    /**
     * Create a new admin site with valid data
     */
    public function test_create_admin_site_with_valid_data()
    {
        $data = [
            'name' => 'Site Administratif Lille',
            'adress' => '10 rue de la Liberté',
        ];

        $response = $this->postJson('/api/config/admin_sites/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Site created successfully',
                'content' => [
                    'name' => 'Site Administratif Lille',
                    'adress' => '10 rue de la Liberté',
                    'is_admin' => true,
                ]
            ]);

        $this->assertDatabaseHas('sites', [
            'name' => 'Site Administratif Lille',
            'adress' => '10 rue de la Liberté',
            'is_admin' => true,
        ]);
    }

    /**
     * Create a new site with invalid data
     */
    public function test_create_site_with_invalid_data()
    {
        $data = [
            'name' => '', // Empty name
            'adress' => '', // Empty address
        ];

        $response = $this->postJson('/api/config/sites/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'adress',
                ]
            ]);
    }

    /**
     * Create a new admin site with invalid data
     */
    public function test_create_admin_site_with_invalid_data()
    {
        $data = [
            'name' => '', // Empty name
            'adress' => '', // Empty address
        ];

        $response = $this->postJson('/api/config/admin_sites/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'name',
                    'adress',
                ]
            ]);
    }

    /**
     * Update a regular site with valid data
     */
    public function test_update_site_with_valid_data()
    {
        $site = Site::where('is_admin', false)->first();

        $data = [
            'name' => 'Site Lyon Modifié',
            'adress' => '20 place Bellecour',
        ];

        $response = $this->postJson("/api/config/sites/update/{$site->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Site updated successfully',
                'content' => [
                    'id' => $site->id,
                    'name' => 'Site Lyon Modifié',
                    'adress' => '20 place Bellecour',
                    'is_admin' => false,
                ]
            ]);

        $this->assertDatabaseHas('sites', [
            'id' => $site->id,
            'name' => 'Site Lyon Modifié',
            'adress' => '20 place Bellecour',
            'is_admin' => false,
        ]);
    }

    /**
     * Update an admin site with valid data
     */
    public function test_update_admin_site_with_valid_data()
    {
        $adminSite = Site::where('is_admin', true)->first();

        $data = [
            'name' => 'Site Administratif Paris Modifié',
            'adress' => '150 rue de Rivoli',
        ];

        $response = $this->postJson("/api/config/admin_sites/update/{$adminSite->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Site updated successfully',
                'content' => [
                    'id' => $adminSite->id,
                    'name' => 'Site Administratif Paris Modifié',
                    'adress' => '150 rue de Rivoli',
                    'is_admin' => true,
                ]
            ]);

        $this->assertDatabaseHas('sites', [
            'id' => $adminSite->id,
            'name' => 'Site Administratif Paris Modifié',
            'adress' => '150 rue de Rivoli',
            'is_admin' => true,
        ]);
    }

    /**
     * Update a site with invalid data
     */
    public function test_update_site_with_invalid_data()
    {
        $site = Site::where('is_admin', false)->first();

        $data = [
            'name' => '',
            'adress' => '',
        ];

        $response = $this->postJson("/api/config/sites/update/{$site->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'error'
            ]);
    }

    /**
     * Update an admin site with invalid data
     */
    public function test_update_admin_site_with_invalid_data()
    {
        $adminSite = Site::where('is_admin', true)->first();

        $data = [
            'name' => '',
            'adress' => '',
        ];

        $response = $this->postJson("/api/config/admin_sites/update/{$adminSite->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'error'
            ]);
    }

    /**
     * Update a non-existing site
     */
    public function test_update_nonexistent_site()
    {
        $data = [
            'name' => 'Site Inexistant',
            'adress' => 'Adresse inexistante',
        ];

        $response = $this->postJson('/api/config/sites/update/99999', $data);

        $response->assertStatus(404); // Laravel will return 404 for model binding
    }

    /**
     * Update a non-existing admin site
     */
    public function test_update_nonexistent_admin_site()
    {
        $data = [
            'name' => 'Site Admin Inexistant',
            'adress' => 'Adresse inexistante',
        ];

        $response = $this->postJson('/api/config/admin_sites/update/99999', $data);

        $response->assertStatus(404); // Laravel will return 404 for model binding
    }

    /**
     * Delete an existing regular site
     */
    public function test_delete_existing_site()
    {
        $site = Site::where('is_admin', false)->orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/sites/delete/{$site->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Site deleted successfully'
            ]);

        $this->assertDatabaseMissing('sites', [
            'id' => $site->id
        ]);
    }

    /**
     * Delete an existing admin site
     */
    public function test_delete_existing_admin_site()
    {
        $adminSite = Site::where('is_admin', true)->orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/admin_sites/delete/{$adminSite->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Admin Site deleted successfully'
            ]);

        $this->assertDatabaseMissing('sites', [
            'id' => $adminSite->id
        ]);
    }

    /**
     * Delete a non-existing site
     */
    public function test_delete_nonexistent_site()
    {
        $response = $this->deleteJson('/api/config/sites/delete/99999');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Site not found'
            ]);
    }

    /**
     * Delete a non-existing admin site
     */
    public function test_delete_nonexistent_admin_site()
    {
        $response = $this->deleteJson('/api/config/admin_sites/delete/99999');

        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Admin Site not found'
            ]);
    }

    /**
     * Performance check for getting sites
     */
    public function test_get_sites_performance()
    {
        // Create many sites to test performance
        Site::factory()->count(50)->create(['is_admin' => false]);
        Site::factory()->count(50)->create(['is_admin' => true]);

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/sites');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }

    /**
     * Performance check for getting admin sites
     */
    public function test_get_admin_sites_performance()
    {
        // Create many admin sites to test performance
        Site::factory()->count(100)->create(['is_admin' => true]);

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/admin_sites');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
