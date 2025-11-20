<?php

// database/seeders/ModuleSeeder.php

namespace Database\Seeders;

use App\Enums\ProductStatus;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\Domain;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use App\Models\Module;
use App\Models\ModuleField;
use App\Models\ModuleFieldType;

class ModuleSeeder extends Seeder
{
    public function run()
    {
        // Exemple de modules à insérer
        $modulesData = [
            [
                'title' => 'Module 1',
                'internal_code' => 'M1',
                'quarter_day_duration' => 4, // Durée en demi-journée
            ],
            [
                'title' => 'Module 2',
                'internal_code' => 'M2',
                'quarter_day_duration' => 2,
            ],
            // Ajoutez d'autres modules selon vos besoins
        ];

        foreach ($modulesData as $moduleData) {
            // Créez le module
            $module = Module::create([
                'title' => $moduleData['title'],
                'internal_code' => $moduleData['internal_code'],
                'quarter_day_duration' => $moduleData['quarter_day_duration'],
                'status' => ProductStatus::from("brouillon"),
                'created_at' => Carbon::now("Europe/Paris"),
                'domain_id' => Domain::first()->id,
                'created_by' => 1
            ]);
            $user = User::find(1);
            $historyController = new ApiHistorieController();
            $historyController->addEvent($module->id, "module", $user);
            // Récupérer tous les types de champs

        }
    }
}
