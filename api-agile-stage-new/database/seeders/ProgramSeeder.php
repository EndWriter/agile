<?php

namespace Database\Seeders;

use App\Http\Controllers\Api\HistorieController as ApiHistorieController;
use App\Http\Controllers\HistorieController;
use App\Models\CommercialOffer;
use App\Models\Program;
use App\Models\ProgramChapter;
use App\Models\ProgramSection;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class ProgramSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $program_sections = [
            [
                'name' => 'Pages de garde',
                'order' => 1,
            ],
            [
                'name' => 'Evaluation préformative',
                'order' => 2,
            ],
            [
                'name' => 'Remise à niveau',
                'order' => 3,
            ],
            [
                'name' => 'Formation',
                'order' => 4,
            ],
            [
                'name' => 'Compléments',
                'order' => 5,
            ],
            [
                'name' => 'Stage en entreprise',
                'order' => 6,
            ],
        ];

        foreach ($program_sections as $program_section) {
            // ProgramSection::create($program_section);
        }

        CommercialOffer::create(['client' => 'La fonte Ardennaise']);

        $program_data =
            [
                'title' => 'Programme 1',
                'clientwise_status' => 'Not sent',
                'owner_id' => 1,
                "status" => 'brouillon',
                'public' => 'FC',
                'offer_id' => CommercialOffer::first()->id,
                'domain_id' => 1,
                // 'sub_domain_id' => '',
                'internal_code' => 'P4168546O',
                'is_accreditation' => true,
                'is_custom' => true,
                'created_at' => Carbon::now("Europe/Paris"),
                'created_by' => 1
            ];
        $user = User::find(1);

        $program = Program::create($program_data);
        $historyController = new ApiHistorieController();
        $historyController->addEvent($program->id, "program", $user);

        $program_chapters = [
            [
                'program_id' => 1,
                "section_id" => 1,
                "order" => 1,
                'title' => 'Couverture',
                "type" => "Front cover",
                "is_visible" => true,
                "json" => json_encode([
                    "title" => 'Couverture',
                    "titled" => "Parcours de formation sur mesure",
                    'program_name' => 'CQPM Soudeur industriel',
                    'contact' => 'Sandrine Colcy',
                    'phone' => 06060060606,
                    'mail' => 'sandrine.colcy@formation-industries-ca.fr',
                    'order' => 1,
                    'is_visible' => true,
                    'type' => 'fiche'
                ])
            ],
            [
                'program_id' => 1,
                "section_id" => 1,
                "order" => 2,
                'title' => 'Sommaire',
                "type" => "Summary",
                "is_visible" => true,
                "json" => json_encode([
                    "title" => 'Sommaire',
                    'type' => 'fiche',
                    'pages' => [
                        [
                            'name' => 'Synthèse des durées',
                            'page_number' => 1,
                            'is_visible' => true,
                            'type' => 'fiche'
                        ],
                        [
                            'name' => 'Présentation du pôle formation UIMM"',
                            'page_number' => 2,
                            'is_visible' => true,
                            'type' => 'commercial',
                        ],
                        [
                            'name' => 'Les étapes capitales de la formation',
                            'page_number' => 3,
                            'is_visible' => true,
                            'type' => 'commercial',
                        ],
                        [
                            'name' => 'Évaluation préformative',
                            'page_number' => 5,
                            'is_visible' => true,
                            'type' => 'folder',
                        ],
                        [
                            'name' => 'Remise à niveau',
                            'page_number' => 6,
                            'is_visible' => true,
                            'type' => 'folder',
                        ],
                        [
                            'name' => 'Formation',
                            'page_number' => 7,
                            'is_visible' => true,
                            'type' => 'folder',
                        ],
                        [
                            'name' => 'Compléments',
                            'page_number' => 24,
                            'is_visible' => true,
                            'type' => 'folder',
                        ],
                        [
                            'name' => 'Stage en entreprise',
                            'page_number' => 25,
                            'is_visible' => true,
                            'type' => 'folder',
                        ],
                    ]
                ])
            ],
            [
                'program_id' => 1,
                "section_id" => 1,
                "order" => 3,
                'title' => 'Synthèse des durées',
                "type" => "Duration summary",
                "is_visible" => true,
                "json" => json_encode([
                    "title" => 'Synthèse des durées',
                    'type' => 'fiche',
                    'pages' => [
                        // Ici le build de toutes les formData pour chaque produit, nom, heures
                    ]
                ])
            ],
            // [
            //     'program_id' =>1,
            //     "section_id" => 1,
            //     "order" => 4,
            //     'title' => 'Présentation du pôle formation UIMM"',
            //     "type" => "Presentation",
            //     "is_visible" => true,
            //     "json" => [
            //         "title" => 'Présentation du pôle formation UIMM"',
            //         'type' => 'commercial',
            //         'pages' => [
            //         ]
            //     ]
            // ]
            // [
            //     'program_id' =>1,
            //     "section_id" => 1,
            //     "order" => 5,
            //     'title' => 'Les étapes capitales de la formation',
            //     "type" => "Steps",
            //     "is_visible" => true,
            //     "json" => [
            //         "title" => 'Les étapes capitales de la formation',
            //         'type' => 'commercial',
            //         'pages' => [
            //         ]
            //     ]
            // ],
            [
                'program_id' => 1,
                "section_id" => 2,
                "order" => 1,
                'title' => 'Évaluation préformative',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 1
            ],
            [
                'program_id' => 1,
                "section_id" => 3,
                "order" => 1,
                'title' => 'Remise à niveau commune',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 2
            ],
            [
                'program_id' => 1,
                "section_id" => 3,
                "order" => 2,
                'title' => 'Remise à niveau technique',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 1
            ],
            [
                'program_id' => 1,
                "section_id" => 4,
                "order" => 1,
                'title' => 'CQPM Soudeur Industriel',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 1
            ],
            [
                'program_id' => 1,
                "section_id" => 4,
                "order" => 2,
                'title' => 'cacesR484 pont roulant',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 2
            ],
            [
                'program_id' => 1,
                "section_id" => 5,
                "order" => 1,
                'title' => 'Certification',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 1
            ],
            [
                'program_id' => 1,
                "section_id" => 6,
                "order" => 1,
                'title' => 'Stage',
                "type" => "Product description",
                "is_visible" => true,
                "json" => '{}',
                "product_id" => 2
            ],
        ];
        // foreach($program_chapters as $chapter) {
        //     ProgramChapter::create($chapter);
        // }
    }
}
