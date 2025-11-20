<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use DB;

class SiteSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('sites')->insert([
            ['name' => 'Pôle Formation UIMM, Charleville-Mézières (Ardennes)', 'adress' => '1 Avenue de l\'Industrie, 08000 Charleville-Mézières', 'is_admin'=>false],
            ['name' => 'Pôle Formation UIMM Campus Sup, Charleville-Mézières (Ardennes)', 'adress' => '2 Rue du Campus, 08000 Charleville-Mézières', 'is_admin'=>false],
            ['name' => 'Pôle Formation UIMM, Donchery (Ardennes)', 'adress' => '3 Boulevard des Forges, 08350 Donchery', 'is_admin'=>false],
            ['name' => 'Pôle Formation UIMM, Rosières-près-Troyes (Aube)', 'adress' => '4 Rue de l\'Apprentissage, 10430 Rosières-près-Troyes', 'is_admin'=>false],
            ['name' => 'Pôle Formation UIMM, Reims (Marne)', 'adress' => '5 Allée des Compagnons, 51100 Reims', 'is_admin'=>false],
            ['name' => 'Pôle Formation UIMM, Saint-Dizier (Haute-Marne)', 'adress' => '6 Rue des Métalliers, 52100 Saint-Dizier', 'is_admin'=>false],
            ['name' => 'Lycée François Bazin, Charleville-Mézières (Ardennes)', 'adress' => '7 Rue François Bazin, 08000 Charleville-Mézières', 'is_admin'=>false],
            ['name' => 'Lycée Eugène Decomble, Chaumont (Haute-Marne)', 'adress' => '8 Rue Eugène Decomble, 52000 Chaumont', 'is_admin'=>false],
            ['name' => 'Lycée Blaise Pascal, Saint-Dizier (Haute-Marne)', 'adress' => '9 Avenue Blaise Pascal, 52100 Saint-Dizier', 'is_admin'=>false],
            ['name' => 'Lycée Etienne Oehmichen, Châlons-en-Champagne (Marne)', 'adress' => '10 Rue Etienne Oehmichen, 51000 Châlons-en-Champagne', 'is_admin'=>false],
            ['name' => 'Lycée Franklin Roosevelt, Reims (Marne)', 'adress' => '11 Boulevard Franklin Roosevelt, 51100 Reims', 'is_admin'=>false],
            ['name' => 'Lycée de La Fontaine du Vé, Sézanne (Marne)', 'adress' => '12 Rue de la Fontaine du Vé, 51120 Sézanne', 'is_admin'=>false],
            ['name' => 'Lycée François 1er, Vitry-le-François (Marne)', 'adress' => '13 Rue François 1er, 51300 Vitry-le-François', 'is_admin'=>false],
            ['name' => 'EiSINe, Charleville-Mézières (Ardennes)', 'adress' => '14 Rue de l\'Innovation, 08000 Charleville-Mézières', 'is_admin'=>false],
            ['name' => 'EiSINe, Reims (Marne)', 'adress' => '15 Rue de l\'Ingénieur, 51100 Reims', 'is_admin'=>false],
            ['name' => 'IUT de Reims-Châlons-Charleville, Reims (Marne)', 'adress' => '16 Rue de l\'Université, 51100 Reims', 'is_admin'=>false],
            ['name' => 'IUT de Reims-Châlons-Charleville, Charleville-Mézières (Ardennes)', 'adress' => '17 Rue de Châlons, 08000 Charleville-Mézières', 'is_admin'=>false],
            ['name' => 'IUT de Troyes, Troyes (Aube)', 'adress' => '18 Avenue de l\'IUT, 10000 Troyes', 'is_admin'=>false],
            ['name' => 'AFPI Charleville-Mézières (Ardennes)', 'adress' => '133 Av. Charles de Gaulle, 08000 Charleville-Mézières', 'is_admin'=>true],
            ['name' => 'CFAI Reims (Marne)', 'adress' => '3 Rue Max Holste, 51100 Reims', 'is_admin'=>true],
        ]);
    }
}
