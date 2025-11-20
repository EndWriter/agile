<?php

// database/seeders/DomainSeeder.php

namespace Database\Seeders;

use App\Enums\ProductStatus;
use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\User;
use Illuminate\Database\Seeder;
use App\Models\Domain;

class DomainSeeder extends Seeder
{
    public function run()
    {
        // Exemple de domains à insérer
        $domainsData = [
            [
                'name' => 'Technologie',
                'code' => '1',
            ],
            [
                'name' => 'Management',
                'code' => '2',
            ],
            [
                'name' => 'Digital',
                'code' => '3',
            ],
            // Ajoutez d'autres domains selon vos besoins
        ];

        foreach ($domainsData as $domainData) {
            // Créez le domain
            $domain = Domain::create([
                'name' => $domainData['name'],
                'code' => $domainData['code'],
            ]);
        }
    }
}
