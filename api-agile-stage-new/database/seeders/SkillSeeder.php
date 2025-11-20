<?php

namespace Database\Seeders;

use App\Enums\ContentOrigin;
use App\Enums\ProductStatus;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\Certifier;
use App\Models\Skill;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SkillSeeder extends Seeder
{

    public function generateInternalCode(int $length = 10): string
    {
        return str_pad((string)random_int(0, (10 ** $length) - 1), $length, '0', STR_PAD_LEFT);
    }

    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $skillsData = [
            [
                'title' => 'Compétence 1',
                'origin' => 'Local', // Remplacez par le type d'origine approprié
                'internal_code' => 'SK1',
                'external_url' => 'https://example.com/skill1',
                'external_end_date' => '2024-12-31',
                'external_code' => "SKILL123",
                'modules' => [1, 2], // IDs des modules associés
            ],
            [
                'title' => 'Compétence 2',
                'origin' => 'Local', // Remplacez par le type d'origine approprié
                'internal_code' => 'SK2',
                'external_url' => 'https://example.com/skill2',
                'external_end_date' => '2024-11-30',
                'external_code' => 'SKILL456',
                'modules' => [2], // IDs des modules associés
            ],
            // Ajoutez d'autres compétences selon vos besoins
        ];

        foreach ($skillsData as $skillData) {
            // Récupérer un certifiant au hasard
            $certifier = Certifier::inRandomOrder()->first();

            // Créer la compétence
            $skill = Skill::create([
                'title' => $skillData['title'],
                'origin' => ContentOrigin::from($skillData['origin']), // Modifiez si nécessaire
                'internal_code' => $this->generateInternalCode(),
                'status' => ProductStatus::from("brouillon"), // Modifiez si nécessaire
                'external_url' => $skillData['external_url'],
                'external_end_date' => Carbon::createFromFormat('Y-m-d', $skillData['external_end_date']),
                'external_code' => $skillData['external_code'],
                'certifier_id' => $certifier->id, // Assigner le certifiant
                'created_at' => Carbon::now("Europe/Paris"),
                'created_by' => 1
            ]);
            $user = User::find(1);

            $historyController = new ApiHistorieController();
            $historyController->addEvent($skill->id, "skill", $user);
            // Synchroniser les modules associés
            // foreach($skillData['modules'] as $index => $module) {
            //     $skill->modules()->attach($module, ['order' => $index]);
            // }
        }
    }
}
