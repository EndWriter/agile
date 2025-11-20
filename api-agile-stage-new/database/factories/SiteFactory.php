<?php

namespace Database\Factories;

use App\Models\Site;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Site>
 */
class SiteFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Site::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->sentence(3, false),
            'adress' => $this->faker->unique()->lexify('???'),
            'is_admin' => $this->faker->boolean()
        ];
    }

    /**
     * Indicate that the certification type is a specific type.
     */
    public function withSpecificType(string $name, string $code, bool $is_admin): static
    {
        return $this->state(fn(array $attributes) => [
            'name' => $name,
            'adress' => $code,
            'is_admin' => $is_admin
        ]);
    }
}
