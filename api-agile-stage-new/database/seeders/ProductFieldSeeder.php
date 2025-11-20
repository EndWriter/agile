<?php

namespace Database\Seeders;

use App\Models\ProductFieldType;
use App\Models\ProductFieldTypeParameter;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProductFieldSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        //PRODUCTS
        // ProductFieldTypeParameter::truncate();
        // ProductFieldType::truncate();
        // $level = ProductFieldType::create(['name' => 'level']);
        $qualification_level = ProductFieldType::create(['name' => 'qualification_level']);
        $adminSites = ProductFieldType::create(['name' => 'admin_sites']);
        $sites = ProductFieldType::create(['name' => 'sites']);
        $contacts = ProductFieldType::create(['name' => 'contacts']);
        $longObjectives = ProductFieldType::create(['name' => 'long_objectives']);
        $objectives = ProductFieldType::create(['name' => 'objectives']);
        $longProgramm = ProductFieldType::create(['name' => 'long_program']);
        $program = ProductFieldType::create(['name' => 'program']);
        $longPublic = ProductFieldType::create(['name' => 'long_public']);
        $public = ProductFieldType::create(['name' => 'public']);
        $longPrerequisites = ProductFieldType::create(['name' => 'long_prerequisites']);
        $prerequisites = ProductFieldType::create(['name' => 'prerequisites']);
        $handicap = ProductFieldType::create(['name' => 'handicap']);
        $longMethod = ProductFieldType::create(['name' => 'long_method']);
        $method = ProductFieldType::create(['name' => 'method']);
        $delay = ProductFieldType::create(['name' => 'delay']);
        $longEvaluation = ProductFieldType::create(['name' => 'long_evaluation']);
        $evaluation = ProductFieldType::create(['name' => 'evaluation']);
        $validation = ProductFieldType::create(['name' => 'validation']);
        $price = ProductFieldType::create(['name' => 'price']);
        $funders = ProductFieldType::create(['name' => 'funders']);
        $access = ProductFieldType::create(['name' => 'access']);
        $longJobDescription = ProductFieldType::create(['name' => 'long_job_description']);
        $jobDescription = ProductFieldType::create(['name' => 'job_description']);
        $longPraticalApplications = ProductFieldType::create(['name' => 'long_practical_applications']);
        $practicalApplications = ProductFieldType::create(['name' => 'practical_applications']);
        $trainingPace = ProductFieldType::create(['name' => 'training_pace']);
        $duration = ProductFieldType::create(['name' => 'duration']);
        $careerOpportunities = ProductFieldType::create(['name' => 'career_opportunities']);
        $furtherStudy = ProductFieldType::create(['name' => 'further_study']);
        $training_benefits = ProductFieldType::create(['name' => 'training_benefits']);
        $formationLength = ProductFieldType::create(['name' => 'formation_length']);

        ProductFieldTypeParameter::insert([
            ['field_type_id' => $longPublic->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $longPublic->id, 'parameter_id' => 12, 'parameter_value' => "Décrivez le public tel qu'il sera indiqué sur le site web"],
            ['field_type_id' => $public->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $public->id, 'parameter_id' => 1, 'parameter_value' => 100],
            ['field_type_id' => $public->id, 'parameter_id' => 12, 'parameter_value' => "Décrivez le public tel qu'il sera indiqué dans l'offre commerciale"],

            ['field_type_id' => $formationLength->id, 'parameter_id' => 2, 'parameter_value' => "checkbox"],
            ['field_type_id' => $adminSites->id, 'parameter_id' => 2, 'parameter_value' => "select"],
            ['field_type_id' => $adminSites->id, 'parameter_id' => 12, 'parameter_value' => "Sélectionnez le site gestionnaire"],
            ['field_type_id' => $sites->id, 'parameter_id' => 2, 'parameter_value' => "select"],
            ['field_type_id' => $sites->id, 'parameter_id' => 12, 'parameter_value' => "Sélectionnez le ou les sites où cette formation peut être dispensée"],
            ['field_type_id' => $contacts->id, 'parameter_id' => 2, 'parameter_value' => "select"],
            ['field_type_id' => $contacts->id, 'parameter_id' => 12, 'parameter_value' => "Sélectionnez le contact public"],

            ['field_type_id' => $longObjectives->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $objectives->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $objectives->id, 'parameter_id' => 1, 'parameter_value' => 500],
            ['field_type_id' => $objectives->id, 'parameter_id' => 13, 'parameter_value' => true],

            ['field_type_id' => $longProgramm->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $program->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $program->id, 'parameter_id' => 1, 'parameter_value' => 400],
            ['field_type_id' => $program->id, 'parameter_id' => 13, 'parameter_value' => true],

            ['field_type_id' => $longPrerequisites->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $prerequisites->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $prerequisites->id, 'parameter_id' => 1, 'parameter_value' => 100],
            ['field_type_id' => $handicap->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $handicap->id, 'parameter_id' => 1, 'parameter_value' => 200],
            ['field_type_id' => $longMethod->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $method->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $method->id, 'parameter_id' => 1, 'parameter_value' => 400],
            ['field_type_id' => $delay->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $delay->id, 'parameter_id' => 1, 'parameter_value' => 200],
            ['field_type_id' => $longEvaluation->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $evaluation->id, 'parameter_id' => 1, 'parameter_value' => 400],
            ['field_type_id' => $evaluation->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $validation->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $validation->id, 'parameter_id' => 1, 'parameter_value' => 200],
            ['field_type_id' => $price->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $funders->id, 'parameter_id' => 2, 'parameter_value' => "select"],
            ['field_type_id' => $access->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $access->id, 'parameter_id' => 1, 'parameter_value' => 100],
            ['field_type_id' => $longJobDescription->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $jobDescription->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $jobDescription->id, 'parameter_id' => 1, 'parameter_value' => 500],
            ['field_type_id' => $longPraticalApplications->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $practicalApplications->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $practicalApplications->id, 'parameter_id' => 1, 'parameter_value' => 500],
            ['field_type_id' => $duration->id, 'parameter_id' => 1, 'parameter_value' => 100],
            ['field_type_id' => $duration->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $trainingPace->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            
            ['field_type_id' => $trainingPace->id, 'parameter_id' => 1, 'parameter_value' => 100],
            ['field_type_id' => $careerOpportunities->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $careerOpportunities->id, 'parameter_id' => 1, 'parameter_value' => 500],
            ['field_type_id' => $furtherStudy->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $furtherStudy->id, 'parameter_id' => 1, 'parameter_value' => 500],
            ['field_type_id' => $training_benefits->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            ['field_type_id' => $training_benefits->id, 'parameter_id' => 1, 'parameter_value' => 400],
            // ['field_type_id' => $level->id, 'parameter_id' => 2, 'parameter_value' => "textarea"],
            // ['field_type_id' => $level->id, 'parameter_id' => 1, 'parameter_value' => "100"],
            ['field_type_id' => $qualification_level->id, 'parameter_id' => 2, 'parameter_value' => "select"],
        ]);
    }
}
