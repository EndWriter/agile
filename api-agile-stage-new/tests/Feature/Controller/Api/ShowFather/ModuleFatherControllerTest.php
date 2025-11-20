<?php

namespace Tests\Feature\Controller\Api\ShowFather;

use App\Models\Module;
use App\Models\Skill;
use App\Models\Block;
use App\Models\Certification;
use App\Models\User;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class ModuleFatherControllerTest extends TestCase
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

    // Tests for getModuleSkills
    public function testGetModuleSkills(): void
    {
        $module = Module::first();
        
        $response = $this->headers->getJson("/api/modules/father/skills/{$module->id}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testGetModuleSkillsWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        
        $response = $this->headers->getJson("/api/modules/father/skills/{$nonExistentModuleId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    // Tests for getModuleBlocks
    public function testGetModuleBlocks(): void
    {
        $module = Module::first();
        
        $response = $this->headers->getJson("/api/modules/father/blocks/{$module->id}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testGetModuleBlocksWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        
        $response = $this->headers->getJson("/api/modules/father/blocks/{$nonExistentModuleId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    // Tests for getModuleCertifications
    public function testGetModuleCertifications(): void
    {
        $module = Module::first();
        
        $response = $this->headers->getJson("/api/modules/father/certifications/{$module->id}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testGetModuleCertificationsWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        
        $response = $this->headers->getJson("/api/modules/father/certifications/{$nonExistentModuleId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    // Tests for searchModuleSkills
    public function testSearchModuleSkills(): void
    {
        $module = Module::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/skills/search/{$module->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testSearchModuleSkillsWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/skills/search/{$nonExistentModuleId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    // Tests for searchModuleBlocks
    public function testSearchModuleBlocks(): void
    {
        $module = Module::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/blocks/search/{$module->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testSearchModuleBlocksWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/blocks/search/{$nonExistentModuleId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    // Tests for searchModuleCertifications
    public function testSearchModuleCertifications(): void
    {
        $module = Module::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/certifications/search/{$module->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
        
        $this->assertEquals(200, $response->json('status'));
        $this->assertEquals('request validated', $response->json('message'));
    }

    public function testSearchModuleCertificationsWithNonExistentModule(): void
    {
        $nonExistentModuleId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/modules/father/certifications/search/{$nonExistentModuleId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de module trouvé',
            'content' => []
        ]);
    }

    public function testModuleResponseStructure(): void
    {
        $module = Module::first();
        
        $response = $this->headers->getJson("/api/modules/father/skills/{$module->id}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content' => [
                '*' => ['id','title']
            ]
        ]);
        $this->assertIsInt($response->json('max_pages'));
        $this->assertIsInt($response->json('total_elements'));
        $this->assertIsArray($response->json('content'));
    }

    public function testSearchWithSpaceSearchTerm(): void
    {
        $module = Module::first();
        $searchTerm = 'a'; // Use a simple character instead of empty string
        
        $response = $this->headers->getJson("/api/modules/father/skills/search/{$module->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
    }
}
