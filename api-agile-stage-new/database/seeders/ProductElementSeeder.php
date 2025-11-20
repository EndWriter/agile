<?php

// database/seeders/FormationElementSeeder.php

namespace Database\Seeders;

use App\Enums\ProductStatus;
use App\Http\Controllers\HistorieController;
use Illuminate\Database\Seeder;
use App\Models\FormationElement;

class FormationElementSeeder extends Seeder
{
    public function run()
{
    for ($i = 1; $i <= 300; $i++) {
        $type = "MODULE";
        $certification_id = null;
        $block_id = null;
        $skill_id = null;
        $module_id = 1;
        if ($i % 5 === 0) {
            $type = "CERTIFICATION";
            $certification_id = 1;
        } else if ($i % 4 === 0) { 
            $type = "BLOCK";
            $block_id = 1;
        } else if ($i % 3 === 0) { 
            $type = "SKILL";
            $skill_id = 1;
        } else if ($i % 7 === 0) {
            $type = "MODULE";
            $module_id = 1;
        }

        if ($type !== "MODULE") {
            $module_id = null;
        }

        $productElementData = [
            'product_id' => $i,
            'certification_id' => $certification_id,
            'block_id' => $block_id,
            'skill_id' => $skill_id,
            'module_id' => $module_id,
            'type' => $type,
        ];

        FormationElement::create($productElementData);
    }
}

}
