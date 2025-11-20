<?php

namespace Tests\Feature\Controller\Api\Config;

use App\Models\Contact;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Foundation\Testing\WithFaker;
use Laravel\Sanctum\Sanctum;
use Tests\TestCase;

class ContactControllerTest extends TestCase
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
        Contact::factory()->create([
            'mail' => 'contact1@example.fr',
        ]);

        // Use the factory to insert it
        Contact::factory()->create([
            'mail' => 'contact2@example.fr',
        ]);
    }

    /**
     * Get all the contacts
     */
    public function test_get_contacts_returns_all_contacts()
    {
        // Find number before assert
        $previousCount = Contact::all()->count();

        // Fetch the road
        $response = $this->getJson('/api/config/contacts');

        $response->assertStatus(200)
            ->assertJsonStructure([
                'status',
                'message',
                'content' => [
                    '*' => [
                        'id',
                        'mail',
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
     * Create a new contact with valid data
     */
    public function test_create_contacts_with_valid_data()
    {
        $data = [
            'mail' => 'addcontact@example.fr',
        ];

        $response = $this->postJson('/api/config/contacts/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 201,
                'message' => 'Contact created successfully',
                'content' => [
                    'mail' => 'addcontact@example.fr',
                ]
            ]);

        $this->assertDatabaseHas('contacts', [
            'mail' => 'addcontact@example.fr',
        ]);
    }

    /**
     * Create a new contact with invalid data
     */
    public function test_create_contacts_with_invalid_data()
    {
        $data = [
            'mail' => '', // Mail vide
        ];

        $response = $this->postJson('/api/config/contacts/create', $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'mail',
                ]
            ]);
    }

    /**
     * Update a contact with valid data
     */
    public function test_update_contacts_with_valid_data()
    {
        $contact = Contact::first();

        $data = [
            'mail' => 'nouveaumail@example.fr',
        ];

        $response = $this->postJson("/api/config/contacts/update/{$contact->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Contact updated successfully',
                'content' => [
                    'id' => $contact->id,
                    'mail' => 'nouveaumail@example.fr',
                ]
            ]);

        $this->assertDatabaseHas('contacts', [
            'id' => $contact->id,
            'mail' => 'nouveaumail@example.fr',
        ]);
    }

    /**
     * Update a contact with invalid data
     */
    public function test_update_contacts_with_invalid_data()
    {
        $contact = Contact::first();

        $data = [
            'mail' => '',
        ];

        $response = $this->postJson("/api/config/contacts/update/{$contact->id}", $data);

        $response->assertStatus(200)
            ->assertJson([
                'status' => 400,
                'message' => 'Validation failed'
            ])
            ->assertJsonStructure([
                'errors' => [
                    'mail',
                ]
            ]);
    }

    /**
     * Delete an existing contact
     */
    public function test_delete_existing_contacts()
    {
        $contact = Contact::orderBy('id', 'desc')->first();

        $response = $this->deleteJson("/api/config/contacts/delete/{$contact->id}");

        $response->assertStatus(200)
            ->assertJson([
                'status' => 200,
                'message' => 'Contact deleted successfully'
            ]);

        $this->assertDatabaseMissing('contacts', [
            'id' => $contact->id
        ]);
    }

    /**
     * Delete a non existing contact
     */
    public function test_delete_nonexistent_contacts()
    {
        $response = $this->deleteJson('/api/config/contacts/delete/99999');
        $response->assertStatus(200)
            ->assertJson([
                'status' => 404,
                'message' => 'Contact not found'
            ]);
    }

    /**
     * Performance check 
     */
    public function test_get_contacts_performance()
    {
        // Créer beaucoup de données pour tester les performances
        Contact::factory()->count(100)->create();

        $startTime = microtime(true);
        $response = $this->getJson('/api/config/contacts');
        $endTime = microtime(true);

        $executionTime = $endTime - $startTime;

        $response->assertStatus(200);
        $this->assertLessThan(1.0, $executionTime, 'La requête prend plus d\'une seconde');
    }
}
