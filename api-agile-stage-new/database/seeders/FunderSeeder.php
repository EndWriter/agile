<?php

namespace Database\Seeders;

use App\Models\Funder;
use Illuminate\Database\Seeder;

class FunderSeeder extends Seeder
{
    public function run()
    {
        $fundersData = [
            ['name' => 'ProA'],
            ['name' => 'CPF'],
            ['name' => 'Autre'],
        ];

        foreach ($fundersData as $funderData) {
            $productData = Funder::create([
                'name' => $funderData['name'],
            ]);
        }
    }
}
