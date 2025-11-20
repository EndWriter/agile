<?php

namespace Database\Factories;

use App\Models\Config;
use Illuminate\Database\Eloquent\Factories\Factory;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Config>
 */
class ConfigFactory extends Factory
{
    protected $model = Config::class;

    public function definition(): array
    {
        return [
            'structure_name' => $this->faker->company,
            'structure_logo' => 'https://via.placeholder.com/150x50.png?text=Logo',
            'top_cover_image' => 'https://via.placeholder.com/800x200.png?text=Top+Cover',
            'bottom_cover_image' => 'https://via.placeholder.com/800x200.png?text=Bottom+Cover',
            'footer_line_1' => 'Nom du pôle',
            'footer_line_2' => 'Site web : ' . $this->faker->domainName,
            'footer_line_3' => 'Département : ' . $this->faker->streetAddress . ' - ' . $this->faker->postcode . ' ' . $this->faker->city . ' - Tél. ' . $this->faker->phoneNumber,
            'footer_line_4' => 'Département : ' . $this->faker->streetAddress . ' - ' . $this->faker->postcode . ' ' . $this->faker->city . ' - Tél. ' . $this->faker->phoneNumber,
            'footer_line_5' => 'Département : ' . $this->faker->streetAddress . ' - ' . $this->faker->postcode . ' ' . $this->faker->city . ' - Tél. ' . $this->faker->phoneNumber,
            'administration_department_mail' => $this->faker->safeEmail,
            'educational_engineering_mail' => $this->faker->safeEmail,
            'planing_department_mail' => $this->faker->safeEmail,
            'sales_management_mail' => $this->faker->safeEmail,
        ];
    }
}
