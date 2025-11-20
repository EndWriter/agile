<?php

namespace Database\Seeders;

// use App\Enums\CertificationType;
use App\Enums\ContentOrigin;
use App\Enums\ProductStatus;
use App\Enums\PublicType;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\Certification;
use App\Models\Certifier;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CertificationSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Exemple de certifications à insérer
        $certificationsData = [
            [
                'title' => 'Certification 1',
                'internal_code' => 'C1',
                'external_url' => 'https://example.com/certification1',
                'external_creation_date' => '2024-01-01',
                'external_end_date' => '2024-12-01',
                'external_code' => 'CERT123',
                "level" => 3,
                'blocks' => [1, 2], // IDs des blocs associés
            ],
            [
                'title' => 'Certification 2',
                'internal_code' => 'C2',
                'external_url' => 'https://example.com/certification2',
                'external_creation_date' => '2024-02-15',
                'external_end_date' => '2024-11-01',
                'external_code' => 'CERT456',
                "level" => 3,
                'blocks' => [2], // IDs des blocs associés
            ],
            // Ajoutez d'autres certifications selon vos besoins
        ];

        foreach ($certificationsData as $certificationData) {
            // Récupérer un certifiant au hasard
            $certifier = Certifier::inRandomOrder()->first();

            // Créer la certification
            $certification = Certification::create([
                'title' => $certificationData['title'],
                'origin' => ContentOrigin::from("Local"),
                'internal_code' => $certificationData['internal_code'],
                'status' => ProductStatus::from("brouillon"),
                'external_url' => $certificationData['external_url'],
                'external_creation_date' => Carbon::createFromFormat('Y-m-d', $certificationData['external_creation_date']),
                'external_end_date' => Carbon::createFromFormat('Y-m-d', $certificationData['external_end_date']),
                'external_code' => $certificationData['external_code'],
                'certifier_id' => $certifier->id,
                // 'type' => CertificationType::from("Bac Pro : Baccalauréat Professionnel"), 
                'created_at' => Carbon::now("Europe/Paris"),
                "level" => $certificationData['level'],
                'created_by' => 1
            ]);
            $user = User::find(1);

            $historyController = new ApiHistorieController();
            $historyController->addEvent($certification->id, "certification", $user);
            // Synchroniser les blocs associés
            // if (isset($certificationData['blocks'])) {
            //     $certification->blocks()->sync($certificationData['blocks']);
            // }
            // foreach ($certificationData["blocks"] as $index => $block) {
            //     $certification->blocks()->attach($block, ['order' => $index]);
            // }
        }
    }
}
