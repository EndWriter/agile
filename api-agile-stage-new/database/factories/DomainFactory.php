<?php

namespace Database\Factories;

use App\Models\Domain;
use Illuminate\Database\Eloquent\Factories\Factory;
use Illuminate\Http\UploadedFile;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Domain>
 */
class DomainFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = Domain::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {

        $file = UploadedFile::fake()->image('logo.png');

        return [
            'name' => $this->faker->unique()->sentence(3, false),
            'code' => $this->faker->unique()->lexify('???'),
            'logo' => $file
        ];
    }

    /**
     * Indicate that the certification type is a specific type.
     */
    public function withSpecificType(string $name, string $code): static
    {
        $file = UploadedFile::fake()->image('logo.png');

        return $this->state(fn(array $attributes) => [
            'name' => $name,
            'code' => $code,
            'logo' => $file
        ]);
    }
}
