<?php

namespace Database\Factories;

use App\Models\Contact;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Contact>
 */
class ContactFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Contact::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'mail' => $this->faker->unique()->sentence(3, false),
        ];
    }

    /**
     * Indicate that the certification type is a specific type.
     */
    public function withSpecificType(string $name, string $code): static
    {
        return $this->state(fn(array $attributes) => [
            'mail' => $name,
        ]);
    }
}
