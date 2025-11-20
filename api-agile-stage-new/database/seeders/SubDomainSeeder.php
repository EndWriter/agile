<?php

namespace Database\Seeders;

use App\Models\SubDomain;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class SubDomainSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $domainsData = [
            [
                'name' => 'Administratif, RH & Financier',
                'code' => 'A',
            ],
            [
                'name' => 'Technologies Industrielles',
                'code' => 'B',
            ],
            [
                'name' => 'Langues',
                'code' => 'C',
            ],
            [
                'name' => 'Organisation Industrielle',
                'code' => 'D',
            ],
            [
                'name' => 'Management, Gestion & Commerce',
                'code' => 'E',
            ],
            [
                'name' => 'Informatique & Numérique',
                'code' => 'F',
            ],
            [
                'name' => 'Formations règlementaires',
                'code' => 'G',
            ],
        ];

        foreach ($domainsData as $domainData) {
            // Créez le domain
            $domain = SubDomain::updateOrInsert([
                'name' => $domainData['name'],
                'code' => $domainData['code'],
            ]);
        }
    }
}
