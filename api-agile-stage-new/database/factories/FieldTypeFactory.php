<?php

namespace Database\Factories;

use App\Models\FieldType;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Model>
 */
class FieldTypeFactory extends Factory
{
    /**
     * The name of the factory's corresponding model.
     *
     * @var string
     */
    protected $model = FieldType::class;

    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name' => $this->faker->unique()->sentence(3, false),
            'max_length' => $this->faker->numberBetween(400, 5000),
            'default_content' => $this->faker->unique()->sentence(10, false),
            'input_type' => 'textarea',
            'displayed_title' => $this->faker->unique()->sentence(10, false),
            'is_configurable' => $this->faker->boolean(),
            'is_active' => $this->faker->boolean()
        ];
    }

    /**
     * Indicate that the certification type is a specific type.
     */
    public function withSpecificType(string $name,  int  $max_length, string $default_content, string $input_type, string $displayed_title, bool $is_configurable, bool $is_valide): static
    {
        return $this->state(fn(array $attributes) => [
            'name' => $name,
            'max_length' => $max_length,
            'default_content' => $default_content,
            'input_type' => 'textarea',
            'displayed_title' => $displayed_title,
            'is_configurable' => $is_configurable,
            'is_active' => $is_valide
        ]);
    }
}
