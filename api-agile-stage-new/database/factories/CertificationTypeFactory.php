<?php

namespace Database\Factories;

use App\Models\CertificationType;
use Illuminate\Database\Eloquent\Factories\Factory;

class CertificationTypeFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = CertificationType::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->sentence(3, false),
            'code' => $this->faker->unique()->lexify('???'),
        ];
    }

    /**
     * Indicate that the certification type is a specific type.
     */
    public function withSpecificType(string $name, string $code): static
    {
        return $this->state(fn(array $attributes) => [
            'name' => $name,
            'code' => $code,
        ]);
    }
}
