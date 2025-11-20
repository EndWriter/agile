<?php

namespace Database\Factories;

use App\Enums\ContentStatus;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Module>
 */
class ModuleFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
           'title' => $this->faker->realTextBetween(12, 55),
            'internal_code'=> $this->faker->country,
            'half_day_duration' => $this->faker->numberBetween(0, 120),
            'status' => $this->faker->randomElement(ContentStatus::map())
        ];
    }
}
