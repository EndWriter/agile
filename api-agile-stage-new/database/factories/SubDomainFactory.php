<?php

namespace Database\Factories;

use App\Models\SubDomain;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Http\UploadedFile;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\SubDomain>
 */
class SubDomainFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = SubDomain::class;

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
