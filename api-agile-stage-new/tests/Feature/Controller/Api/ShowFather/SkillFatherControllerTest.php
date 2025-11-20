<?php

namespace Tests\Feature\Controller\Api\ShowFather;

use App\Models\Skill;
use App\Models\Block;
use App\Models\Certification;
use App\Models\User;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class SkillFatherControllerTest extends TestCase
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

    // Tests for getSkillBlocks
    public function testGetSkillBlocks(): void
    {
        $skill = Skill::first();
        
        $response = $this->headers->getJson("/api/skills/father/blocks/{$skill->id}/1");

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

    public function testGetSkillBlocksWithNonExistentSkill(): void
    {
        $nonExistentSkillId = 999999;
        
        $response = $this->headers->getJson("/api/skills/father/blocks/{$nonExistentSkillId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de compétence trouvée',
            'content' => []
        ]);
    }

    // Tests for getSkillCertifications
    public function testGetSkillCertifications(): void
    {
        $skill = Skill::first();
        
        $response = $this->headers->getJson("/api/skills/father/certifications/{$skill->id}/1");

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

    public function testGetSkillCertificationsWithNonExistentSkill(): void
    {
        $nonExistentSkillId = 999999;
        
        $response = $this->headers->getJson("/api/skills/father/certifications/{$nonExistentSkillId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de compétence trouvée',
            'content' => []
        ]);
    }

    // Tests for searchSkillBlocks
    public function testSearchSkillBlocks(): void
    {
        $skill = Skill::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/blocks/search/{$skill->id}/{$searchTerm}/1");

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

    public function testSearchSkillBlocksWithNonExistentSkill(): void
    {
        $nonExistentSkillId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/blocks/search/{$nonExistentSkillId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de compétence trouvée',
            'content' => []
        ]);
    }

    // Tests for searchSkillCertifications
    public function testSearchSkillCertifications(): void
    {
        $skill = Skill::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/certifications/search/{$skill->id}/{$searchTerm}/1");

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

    public function testSearchSkillCertificationsWithNonExistentSkill(): void
    {
        $nonExistentSkillId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/certifications/search/{$nonExistentSkillId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de compétence trouvée',
            'content' => []
        ]);
    }

    public function testSkillResponseStructure(): void
    {
        $skill = Skill::first();
        
        $response = $this->headers->getJson("/api/skills/father/blocks/{$skill->id}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content' => [
                '*' => [
                    'id',
                    'title'
                ]
            ]
        ]);
        
        $this->assertIsInt($response->json('max_pages'));
        $this->assertIsInt($response->json('total_elements'));
        $this->assertIsArray($response->json('content'));
    }

    public function testSearchWithSpaceSearchTerm(): void
    {
        $skill = Skill::first();
        $searchTerm = 'a'; // Use a simple character instead of empty string
        
        $response = $this->headers->getJson("/api/skills/father/blocks/search/{$skill->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
    }

    public function testSearchSkillBlocksResponseStructure(): void
    {
        $skill = Skill::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/blocks/search/{$skill->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content' => [
                '*' => [
                    'id',
                    'title'
                ]
            ]
        ]);
        
        $this->assertIsInt($response->json('max_pages'));
        $this->assertIsInt($response->json('total_elements'));
        $this->assertIsArray($response->json('content'));
    }

    public function testSearchSkillCertificationsResponseStructure(): void
    {
        $skill = Skill::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/skills/father/certifications/search/{$skill->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content' => [
                '*' => [
                    'id',
                    'title'
                ]
            ]
        ]);
        
        $this->assertIsInt($response->json('max_pages'));
        $this->assertIsInt($response->json('total_elements'));
        $this->assertIsArray($response->json('content'));
    }
}
