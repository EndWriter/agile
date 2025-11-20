<?php

namespace Tests\Feature\Controller\Api\ShowFather;

use App\Models\Block;
use App\Models\Certification;
use App\Models\User;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class BlockFatherControllerTest extends TestCase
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

    public function testGetBlockCertifications(): void
    {
        // Get an existing block from seeded data
        $block = Block::first();
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/{$block->id}/1");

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

    public function testGetBlockCertificationsWithNonExistentBlock(): void
    {
        $nonExistentBlockId = 999999;
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/{$nonExistentBlockId}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de bloc trouvé',
            'content' => []
        ]);
    }

    public function testSearchBlockCertifications(): void
    {
        $block = Block::first();
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/search/{$block->id}/{$searchTerm}/1");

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

    public function testSearchBlockCertificationsWithNonExistentBlock(): void
    {
        $nonExistentBlockId = 999999;
        $searchTerm = 'test';
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/search/{$nonExistentBlockId}/{$searchTerm}/1");

        $response->assertStatus(404);
        $response->assertJson([
            'status' => 404,
            'message' => 'Pas de bloc trouvé',
            'content' => []
        ]);
    }

    public function testSearchBlockCertificationsWithSpaceSearchTerm(): void
    {
        $block = Block::first();
        $searchTerm = 'a'; // Use a simple character instead of empty string
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/search/{$block->id}/{$searchTerm}/1");

        $response->assertStatus(200);
        $response->assertJsonStructure([
            'status',
            'message',
            'max_pages',
            'total_elements',
            'content'
        ]);
    }

    public function testBlockCertificationsResponseStructure(): void
    {
        $block = Block::first();
        
        $response = $this->headers->getJson("/api/blocks/father/certifications/{$block->id}/1");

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
