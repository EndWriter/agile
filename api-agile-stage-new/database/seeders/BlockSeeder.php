<?php

namespace Database\Seeders;

use App\Enums\ContentOrigin;
use App\Enums\ProductStatus;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\Block;
use App\Models\Certifier;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class BlockSeeder extends Seeder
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
        $blocksData = [
            [
                'title' => 'Block 1',
                'internal_code' => $this->generateInternalCode(),
                'external_url' => 'https://example.com/block1',
                'external_creation_date' => '2024-01-01',
                'external_end_date' => '2024-06-01',
                'external_code' => 'EX123',
                'certifier_id' => 'Certifier A',
                'skills' => [1], // IDs des compétences
            ],
            [
                'title' => 'Block 2',
                'internal_code' => $this->generateInternalCode(),
                'external_url' => 'https://example.com/block2',
                'external_creation_date' => '2024-01-15',
                'external_end_date' => '2024-07-01',
                'external_code' => 'EX456',
                'certifier_id' => 'Certifier B',
                'skills' => [1], // IDs des compétences
            ],
            // Ajoutez d'autres blocs selon vos besoins
        ];

        foreach ($blocksData as $blockData) {
            // Créer le certifiant
            $certifier = Certifier::inRandomOrder()->first();

            // Créer le bloc
            $block = Block::create([
                'title' => $blockData['title'],
                'origin' => ContentOrigin::from("Local"), // Modifiez si nécessaire
                'internal_code' => $blockData['internal_code'],
                'status' => ProductStatus::from("brouillon"), // Modifiez si nécessaire
                'external_url' => $blockData['external_url'],
                'external_creation_date' => $blockData['external_creation_date'],
                'external_end_date' => $blockData['external_end_date'],
                'external_code' => $blockData['external_code'],
                'certifier_id' => $certifier->id,
                'created_at' => Carbon::now("Europe/Paris"),
                'created_by' => 1
            ]);
            $user = User::find(1);
            $historyController = new ApiHistorieController();
            $historyController->addEvent($block->id, "block", $user);
            // Synchroniser les compétences associées

            // foreach($blockData['skills'] as $index => $skill) {
            //     $block->skills()->attach($skill, ['order' => $index]);
            // }
        }
    }
}
