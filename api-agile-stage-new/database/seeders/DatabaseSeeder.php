<?php

namespace Database\Seeders;

use App;
use App\Models\Certifier;
use App\Models\FieldParameter;
use App\Models\FieldType;
use App\Models\Funder;
use App\Models\Module;
use App\Models\ModuleFieldType;
use App\Models\ModuleFieldTypeParameter;
use App\Models\Product;
use App\Models\FormationElement;
use App\Models\ProductFieldType;
use App\Models\ProductFieldTypeParameter;
use App\Models\ProductFunders;
use App\Models\User;
// use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use App\Models\UserRight;
use DB;
use Hash;
use Illuminate\Database\Seeder;

use function Laravel\Prompts\text;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        if (App::environment(['production', 'prod', 'preprod'])) { // DO NOT USE TRUNCATE HERE
            // $this->call([
            //     SubDomainSeeder::class,
            // CertificationTypeSeeder::class
            // ]);
            // $this->call([
            //     UserSeeder::class,
            // ]);
            return;
        }

        // ModuleFieldTypeParameter::truncate();
        // ModuleFieldType::truncate();

        // FieldParameter::truncate();
        // Certifier::truncate();
        // Funder::truncate();


        $this->call([
            UserSeeder::class,
        ]);
        $this->call([
            // ProductFieldSeeder::class,
            CertifierSeeder::class,
            DomainSeeder::class,
            FunderSeeder::class,
            SiteSeeder::class,
            ModuleSeeder::class,
            SkillSeeder::class,
            BlockSeeder::class,
            CertificationSeeder::class,
            ProductSeeder::class,
            // FormationElementSeeder::class,
            ProgramSeeder::class,
            SubDomainSeeder::class,
            CertificationTypeSeeder::class
        ]);
    }
}
