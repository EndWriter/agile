<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Config;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;
use Intervention\Image\Laravel\Facades\Image;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ConfigControllerTest extends TestCase
{
    use RefreshDatabase;

    public function setUp(): void
    {
        parent::setUp();

        // Création d’un utilisateur admin
        $user =  User::get()->where('last_name', '=', 'derr')->first();


        Sanctum::actingAs($user, ['*']);

        if (Config::first() == null) {
            // Création d’une config de base
            Config::factory()->create();
        }
    }

    /**
     * Test GET /api/config/global
     */
    public function test_get_global_config()
    {
        $response = $this->getJson('/api/config/global');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    'educational_engineering_mail',
                    'planing_department_mail',
                    'sales_management_mail',
                    'administration_department_mail',
                    'footer_line_1',
                    'footer_line_2',
                    'footer_line_3',
                    'footer_line_4',
                    'footer_line_5',
                    'structure_name',
                    'top_cover_image',
                    'bottom_cover_image',
                    'structure_logo'
                ],
            ])
            ->assertJson([
                'status' => 200,
                'message' => 'request validated'
            ]);
    }

    /**
     * Update a config with valid data
     */
    public function test_update_config_with_valid_data()
    {
        $config = Config::first();

        $data = [
            'formData' => json_encode(['structure_name' => 'Nouveau nom de config',])
        ];

        $response = $this->post("/api/config/global/update", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'request validated',
                'content' => [
                    'structure_name' => 'Nouveau nom de config'
                ]
            ])
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    'structure_name',
                    'educational_engineering_mail',
                    'planing_department_mail',
                    'sales_management_mail',
                    'administration_department_mail',
                    'footer_line_1',
                    'footer_line_2',
                    'footer_line_3',
                    'footer_line_4',
                    'footer_line_5',
                    'structure_logo',
                    'top_cover_image',
                    'bottom_cover_image'
                ]
            ]);

        $this->assertDatabaseHas('configs', [
            'id' => $config->id,
            'structure_name' => 'Nouveau nom de config',
        ]);
    }


    /**
     * Update a config with invalid data
     */
    public function test_update_config_with_invalid_data()
    {
        $config = Config::first();

        $data = [
            'formData' => ['structure_namedazdaz' => 'Nouveau nom de config',]
        ];

        $response = $this->post("/api/config/global/update", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 422,
                'error' => 'The form data field must be a valid JSON string.',

            ]);
    }

    /**
     * Update a config with valid data
     */
    public function test_update_top_cover_image_with_valid_data()
    {
        $config = Config::first();

        $file = UploadedFile::fake()->image('logo.png');

        $data = [
            'top_cover_image' => $file
        ];


        $response = $this->post("/api/config/global/update", $data);


        $file = Image::read($file)
            ->encode()->toDataUri();

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'request validated',
                'content' => [
                    'top_cover_image' => $file
                ]
            ])
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    'structure_name',
                    'educational_engineering_mail',
                    'planing_department_mail',
                    'sales_management_mail',
                    'administration_department_mail',
                    'footer_line_1',
                    'footer_line_2',
                    'footer_line_3',
                    'footer_line_4',
                    'footer_line_5',
                    'structure_logo',
                    'top_cover_image',
                    'bottom_cover_image'
                ]
            ]);

        $this->assertDatabaseHas('configs', [
            'id' => $config->id,
            'top_cover_image' => $file,
        ]);
    }

    /**
     * Update a config with invalid data
     */
    public function test_update_top_cover_image_with_invalid_data()
    {
        $config = Config::first();

        $file =  UploadedFile::fake()->create('installer.exe', 1000, 'application/octet-stream');

        $data = [
            'top_cover_image' => $file
        ];

        $response = $this->post("/api/config/global/update", $data);

        $response->assertStatus(400)
            ->assertJson([
                'status' => 400,
                'message' => 'Invalid file upload.',

            ]);
    }
}
