<?php

namespace Database\Seeders;

use DB;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class CertificationTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $certificationsType = [
            ['code' => 'BC', 'name' => 'Bac Pro : Baccalauréat Professionnel'],
            ['code' => 'TP', 'name' => 'Titre Pro : Titre Professionnel'],
            ['code' => 'LP', 'name' => 'Licence Pro : Licence Professionnelle'],
            ['code' => 'BA', 'name' => 'Bachelor'],
            ['code' => 'IN', 'name' => 'Ingénieur'],
            ['code' => 'MS', 'name' => 'MS : Master of Science'],
            ['code' => 'MU', 'name' => 'Master : Master reconnu par les universités'],
            ['code' => 'MA', 'name' => 'Mastère : Titre de niveau 7'],
            ['code' => 'CC', 'name' => 'CCPM : Certificat de Compétences Professionnelles de la Métallurgie'],
            ['code' => 'CQ', 'name' => 'CQP : Certificat de Qualification Professionnelle'],
            ['code' => 'CM', 'name' => 'CQPM : Certificat de Qualification Paritaire de la Métallurgie'],
            ['code' => 'CI', 'name' => 'CQPI : CQP Interbranches'],
            ['code' => 'CS', 'name' => 'CS : Certification de Spécialisation'],
            ['code' => 'ME', 'name' => 'Ecoles UIMM : Ecole du Management ou école PSSE'],
            ['code' => 'BT', 'name' => 'BTS : Brevet de Technicien Supérieur'],
            ['code' => 'DC', 'name' => 'DCG : Diplôme de Comptabilité de de Gestion'],
            ['code' => 'DS', 'name' => 'DSCG : Diplôme Supérieur de Comptabilité de de Gestion'],
            ['code' => 'CA', 'name' => 'CAP : Certificat d\'aptitude professionnelle'],
            ['code' => 'TI', 'name' => 'TITRE : Titre'],
        ];

        foreach ($certificationsType as $type) {
            DB::table('certification_types')->updateOrInsert($type);
        }
    }
}
