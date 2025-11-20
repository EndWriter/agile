<?php

namespace Database\Seeders;

use App\Models\Certifier;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class CertifierSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Certifier::insert([
            ['name' => 'UIMM'],
            ['name' => 'EN'],
            ['name' => 'Ministère de l\'Education Nationale et de la Jeunesse'],
            ['name' => 'Union des Industries et Métiers de la Métallurgie (UIMM)'],
            ['name' => 'Ministère de l\'Enseignement Supérieur et de la Recherche'],
            ['name' => 'Université Paris-Panthéon-Assas'],
            ['name' => 'Ministère du Travail du Plein emploi et de l\'Insertion'],
            ['name' => 'CCI France'],
            ['name' => 'Conservatoire national des arts et métiers (Cnam)'],
            ['name' => 'Université de Reims Champagne-Ardenne (URCA)'],
            ['name' => 'FORMATIVES'],
            ['name' => 'Ecole Privée des Sciences Informatiques (EPSI)'],
            ['name' => 'AFORP FORMATION (CFAI)'],
            ['name' => 'INSCAM - GROUPE ESCCOT'],
            ['name' => 'Association pour la formation au management à la gestion et à l’entrepreneuriat (AFMGE)'],
            ['name' => 'HAUT COMMISSARIAT DE LA REPUBLIQUE EN POLYNESIE FRANCAISE'],
            ['name' => 'CFAI de Champagne Ardenne'],
            ['name' => 'Institut de Formation aux Affaires et à la Gestion'],
            ['name' => 'Association pour le Développement de l\'Insertion Professionnelle (ADIP)']
        ]);
    }
}
