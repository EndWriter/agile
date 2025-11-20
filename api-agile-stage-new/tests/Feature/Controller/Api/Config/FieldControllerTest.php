<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\FieldType;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class FieldControllerTest extends TestCase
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

        // Create test data for configurable field types
        FieldType::factory()->create([
            'name' => 'product_custom_1',
            'displayed_title' => 'Custom Field 1',
            'default_content' => 'Default content 1',
            'max_length' => 255,
            'is_configurable' => true,
            'is_active' => true,
        ]);

        FieldType::factory()->create([
            'name' => 'product_custom_2',
            'displayed_title' => 'Custom Field 2',
            'default_content' => 'Default content 2',
            'max_length' => 500,
            'is_configurable' => true,
            'is_active' => false,
        ]);

        // Create a non-configurable field type for testing
        FieldType::factory()->create([
            'name' => 'product_standard',
            'displayed_title' => 'Standard Field',
            'default_content' => 'Standard content',
            'max_length' => 100,
            'is_configurable' => false,
            'is_active' => true,
        ]);
    }

    /**
     * Get all configurable field types
     */
    public function test_get_configurable_field_types_returns_only_configurable_types()
    {
        // Find number of configurable field types before assert
        $previousCount = FieldType::where('is_configurable', true)->count();

        // Fetch the configurable field types
        $response = $this->getJson('/api/config/field_types/custom');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'name',
                        'displayed_title',
                        'default_content',
                        'max_length',
                        'is_configurable',
                        'is_active',
                    ]
                ]
            ])
            ->assertJson([
                'status' => 200,
                'message' => 'request validated'
            ]);

        $this->assertCount($previousCount, $response->json('content'));

        // Verify that only configurable field types are returned
        $content = $response->json('content');
        foreach ($content as $fieldType) {
            $this->assertTrue($fieldType['is_configurable']);
        }
    }

    /**
     * Update a configurable field type with valid data
     */
    public function test_update_configurable_field_type_with_valid_data()
    {
        $fieldType = FieldType::where('is_configurable', true)->first();

        $data = [
            'default_content' => 'Updated default content',
            'displayed_title' => 'Updated Custom Field',
            'max_length' => 300,
            'is_active' => false,
        ];

        $response = $this->postJson("/api/config/field_types/custom/update/{$fieldType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'FieldType updated successfully',
                'content' => [
                    'id' => $fieldType->id,
                    'default_content' => 'Updated default content',
                    'displayed_title' => 'Updated Custom Field',
                    'max_length' => 300,
                    'is_active' => false,
                ]
            ]);

        $this->assertDatabaseHas('field_types', [
            'id' => $fieldType->id,
            'default_content' => 'Updated default content',
            'displayed_title' => 'Updated Custom Field',
            'max_length' => 300,
            'is_active' => false,
        ]);
    }

    /**
     * Update a configurable field type with invalid data
     */
    public function test_update_configurable_field_type_with_invalid_data()
    {
        $fieldType = FieldType::where('is_configurable', true)->first();

        $data = [
            'default_content' => 'Valid content',
            'displayed_title' => '', // Empty title should fail
            'max_length' => 'not_a_number', // Should be integer
            'is_active' => 'not_boolean', // Should be boolean
        ];

        $response = $this->postJson("/api/config/field_types/custom/update/{$fieldType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'max_length',
                    'is_active',
                ]
            ]);
    }

    /**
     * Update a standard field type with valid data
     */
    public function test_update_standard_field_type_with_valid_data()
    {
        $fieldType = FieldType::where('is_configurable', false)->first();

        $data = [
            'default_content' => 'Updated standard content',
            'displayed_title' => 'Updated Standard Field',
            'max_length' => 150,
        ];

        $response = $this->postJson("/api/config/field_types/update/{$fieldType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'FieldType updated successfully',
                'content' => [
                    'id' => $fieldType->id,
                    'default_content' => 'Updated standard content',
                    'displayed_title' => 'Updated Standard Field',
                    'max_length' => 150,
                ]
            ]);

        $this->assertDatabaseHas('field_types', [
            'id' => $fieldType->id,
            'default_content' => 'Updated standard content',
            'displayed_title' => 'Updated Standard Field',
            'max_length' => 150,
        ]);
    }

    /**
     * Update a standard field type with invalid data
     */
    public function test_update_standard_field_type_with_invalid_data()
    {
        $fieldType = FieldType::where('is_configurable', false)->first();

        $data = [
            'default_content' => 'Valid content',
            'displayed_title' => '', // Empty title should fail
            'max_length' => 'not_a_number', // Should be integer
        ];

        $response = $this->postJson("/api/config/field_types/update/{$fieldType->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'displayed_title',
                    'max_length',
                ]
            ]);
    }



    /**
     * Performance check for getting configurable field types
     */
    public function test_get_configurable_field_types_performance()
    {
        // Create many field types to test performance
        FieldType::factory()->count(100)->create(['is_configurable' => true]);

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/field_types/custom');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
