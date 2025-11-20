<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;


use App\Http\Resources\BlockCollection;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\FunderCollection;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\ProductCollection;
use App\Http\Resources\ProgramCollection;
use App\Http\Resources\SkillCollection;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Certifier;
use App\Models\CommercialOffer;
use App\Models\Funder;
use App\Models\Module;
use App\Models\Product;
use App\Models\FormationElement;
use App\Models\Program;
use App\Models\Site;
use App\Models\Skill;
use DB;
use Error;
use Illuminate\Http\Request;
use InvalidArgumentException;
use Log;
use Schema;
use Validator;

class HelperController extends Controller
{


    public function mapElementsToCollection(string $modelType, $elements)
    {
        switch ($modelType) {
            case 'modules':
                return new ModuleCollection($elements, false);
            case 'skills':
                return new SkillCollection($elements, false);
            case 'blocks':
                return new BlockCollection($elements, false);
            case 'certifications':
                return new CertificationCollection($elements, false);
            default:
                return $elements;
        }
    }

    public function searchAll($searchTerm)
    {

        $models = [
            'modules' => Module::query(),
            'skills' => Skill::query(),
            'blocks' => Block::query(),
            'certifications' => Certification::query(),
        ];
        $modules = [];
        $skills = [];
        $blocks = [];
        $certifications = [];
        foreach ($models as $modelType => $query) {
            $query->where('status', 'valide');
            $columns = Schema::getColumnListing($modelType);
            $query->where(function ($query) use ($searchTerm, $columns, $modelType) {
                foreach ($columns as $column) {
                    $columnType = DB::getSchemaBuilder()->getColumnType($modelType, $column);
                    if (in_array($columnType, ['string', 'text', 'varchar'])) {
                        // $query->orWhereRaw('LOWER(unaccent(' . $column . ')) LIKE unaccent(?)', ['%' . $searchTerm . '%']);
                        $query->orWhereRaw('LOWER(' . $column . ') ILIKE ?', ['%' . $searchTerm . '%']);
                    } else {
                        $query->orWhere($column, 'like', '%' . $searchTerm . '%');
                    }
                }
            });
            $elements = $query->get();
            if ($modelType === "modules") {
                // $collection = $this->mapElementsToCollection($modelType, $elements);
                $modules = $elements;
            } else if ($modelType === "skills") {
                $skills = $elements;
            } else if ($modelType === "blocks") {
                $blocks = $elements;
            } else {
                $certifications = $elements;
            }
        }

        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => [new ModuleCollection($modules, false), new SkillCollection($skills, false), new BlockCollection($blocks, false), new CertificationCollection($certifications, false)]
            ]
        );
    }


    public function estimatePageNumberForProduct(array $product, string $type)
    {
        $productPages = 0;
        if ($type == "CERTIFICATION") {
            $productPages += 2;
            $blocks = $product['blocs'];
            foreach ($blocks as $block) {
                foreach ($block['competences'] as $skill) {
                    foreach ($skill['modules'] as $module) {
                        $productPages += 1;
                    }
                }
            }
        } else if ($type == "BLOCK") {
            $productPages += 2;
            $skills = $product['competences'];
            foreach ($skills as $skill) {
                foreach ($skill['modules'] as $module) {
                    $productPages += 1;
                }
            }
        } else if ($type == "SKILL") {
            $productPages += 1;
            $modules = $product['modules'];
            foreach ($modules as $module) {
                $productPages += 1;
            }
        } else if ($type == "MODULE") {
            $productPages += 1;
        }

        return $productPages;
    }

    public function findDurationByType(FormationElement $element, string $type): float|null
    {

        $totalDuration = 0;
        if (strtolower($type) === "module") {
            $module = Module::find($element["module_id"]);
            if (!$module) {
                return null; // Module not found
            }
            if ($module->hours_duration) {
                return $module->hours_duration;
            }
            if ($module->quarter_day_duration) {
                return $module->quarter_day_duration * 1.75;  // Conversion to hours
            }
        }

        if (strtolower($type) === "skill") {
            $skill = Skill::query()
                ->where('skills.id', $element["skill_id"])
                ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'skills.id')
                ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                ->select('skills.*', DB::raw("SUM( COALESCE(m.quarter_day_duration* 1.75, m.hours_duration, 0)::float)  as hours_duration"))
                ->groupBy('skills.id')
                ->first();
            return $skill->hours_duration;
        }

        if (strtolower($type) === "block") {
            $blocks = Block::query()
                ->where('blocks.id', $element["block_id"])
                ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'blocks.id')
                ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                ->select('blocks.*', DB::raw("SUM( COALESCE(m.quarter_day_duration* 1.75, m.hours_duration, 0)::float)  as hours_duration"))
                ->groupBy('blocks.id')
                ->first();
            return $blocks->hours_duration;
        }

        if (strtolower($type) === "certification") {
            $certification = Certification::query()
                ->leftJoin('certification_blocks as cb', 'cb.certification_id', '=', 'certifications.id')
                ->leftJoin('block_skills as bs', 'bs.block_id', '=', 'cb.block_id')
                ->leftJoin('skill_modules as sm', 'sm.skill_id', '=', 'bs.skill_id')
                ->leftJoin('modules as m', 'm.id', '=', 'sm.module_id')
                ->groupBy('certifications.id')
                ->where('certifications.id', "=", $element["certification_id"])
                ->first(['certifications.*', DB::raw("SUM( COALESCE(m.quarter_day_duration * 1.75, m.hours_duration, 0)::float)  as hours_duration")]);

            return $certification->hours_duration;
        }
        return $totalDuration;
    }



    public function transformTypeIntoLabel(string $type)
    {
        switch ($type) {
            case 'title':
                return 'Titre';
            case 'short_name':
                return 'Titre abrégé';
            case 'created_at':
                return 'Produit créé le';
            case 'updated_at':
                return 'Produit modifié le ... par ....';
            case 'archived_at':
                return 'Produit archivé le';
            case 'status':
                return 'Statut';
            case 'formation_type':
                return 'Type de public';
            case 'long_public':
                return 'Description du public (Pour offre commerciale)';
            case 'public':
                return 'Description résumé du public (Pour site web)';
            case 'formation_length':
                return 'Formation longue ou courte';
            case 'domain':
                return 'Domaine';
            case 'duration':
                return 'Durée de la formation';
            case 'half_day_duration':
                return 'Durée en 1/2 journées';
            case 'admin_sites':
                return 'Site gestionnaire';
            case 'sites':
                return 'Lieux de formation';
            case 'long_objectives':
                return 'Objectifs de la formation';
            case 'objectives':
                return 'Récapitulatif des objectifs';
            case 'long_program':
                return 'Programme de la formation';
            case 'program':
                return 'Version courte du programme';
            case 'contacts':
                return 'Contact public';
            case 'contact':
                return 'Contact public';
            case 'long_prerequisites':
                return 'Prérequis';
            case 'prerequisites':
                return 'Récapitulatif des prérequis';
            case 'handicap':
                return 'Handicap';
            case 'long_method':
                return 'Méthodes mobilisées';
            case 'method':
                return 'Méthodes mobilisées';
            case 'delay':
                return 'Délai d\'accès';
            case 'long_evaluation':
                return 'Modalités d\'évaluation';
            case 'evaluation':
                return 'Récapitulatif des modalités d\'évaluation';
            case 'validation':
                return 'Validation';
            case 'access':
                return 'Modalités d\'accès';
            case 'price':
                return 'Coût de la formation';
            case 'long_job_description':
                return 'Description du métier';
            case 'job_description':
                return 'Récapitulatif de la description du métier';
            case 'long_practical_applications':
                return 'Applications pratiques';
            case 'practical_applications':
                return 'Récapitulatif des applications pratiques';
            case 'training_pace':
                return 'Rythme de formation';
            case 'career_opportunities':
                return 'Perspectives de carrière';
            case 'further_study':
                return 'Poursuite d\'études';
            case 'comment':
                return 'Commentaire';
            case 'level':
                return 'Niveau affiché au public';
            case 'qualification_level':
                return 'Niveau de qualification';
            case 'Relation':
                return 'Formations similaires';
            case 'funders':
                return 'Financements possibles';
            case 'goals':
                return 'Objectifs';
            case 'goals_resume':
                return 'Résumé des objectifs';
            case 'program_resume':
                return 'Résumé du programme';
            case 'last_modif':
                return 'Dernière modification';
            case 'id':
                return 'Identifiant Base de données';
            case 'order':
                return 'Ordre';
            case 'internal_code':
                return 'Code interne';
            case 'certifier':
                return 'Organisme certificateur';
            case 'origin':
                return 'Type';
            case 'external_url':
                return 'URL France compétences';
            case 'external_end_date':
                return 'Date de fin de validité France Compétences';
            case 'external_creation_date':
                return 'Date de création France Compétences';
            case 'external_code':
                return 'Code France Compétences';
            case "short_title":
                return 'Titre abrégé';
            case 'public_type':
                return 'Type de public';
            case 'type':
                return 'Type';
            case 'accreditation_month_duration':
                return "Durée de validite d'accreditation en mois";
            case 'is_custom':
                return "Produit sur mesure";
            case 'training_benefits':
                return 'Les plus de la formation';
            case 'formation_career_opportunities':
                return 'Perspectives de carrière';
            case 'formation_further_study':
                return 'Poursuite d\'études';
            case 'formation_training_pace':
                return 'Rythme de la formation';
            case 'formation_delay':
                return 'Délai d\'accès';
            case 'formation_qualification_level':
                return 'Niveau de qualification';
            case 'formation_long_objectives':
                return 'Objectifs de la formation';
            case 'formation_objectives':
                return 'Version courte des objectifs';
            case 'formation_long_program':
                return 'Programme de la formation';
            case 'formation_program':
                return 'Version courte du programme';
            case 'formation_long_method':
                return 'Méthodes mobilisées';
            case 'formation_method':
                return 'Version courte des méthodes mobilisées';
            case 'formation_long_practical_applications':
                return 'Applications pratiques';
            case 'formation_practical_applications':
                return 'Version courte des applications pratiques';
            case 'formation_evaluation':
                return 'Version courte des modalités d\'évaluation';
            case 'formation_long_evaluation':
                return 'Modalités d\'évaluation';
            case 'formation_validation':
                return 'Validation';
            case 'formation_access':
                return 'Modalités d\'accès';
            case 'formation_duration':
                return 'Durée de la formation';
            case 'formation_job_description':
                return 'Version courte de la description du métier';
            case 'formation_long_job_description':
                return 'Description du métier';
            case 'formation_training_benefits':
                return 'Les plus de la formation';
            case 'formation_handicap':
                return 'Handicap';
            case 'module_goals':
                return 'Objectifs';
            case 'module_program':
                return 'Programme';
            case 'module_method':
                return 'Méthode mobilisée';
            case 'product_margin':
                return 'Marge estimée';
            case 'product_tva':
                return 'TVA(%)';
            case 'product_funders_description':
                return 'Description du financement';
            case 'product_long_public':
                return 'Description du public';
            case 'product_public':
                return 'Version courte de la description du public';
            case 'product_long_prerequisites':
                return 'Prérequis';
            case 'product_prerequisites':
                return 'Version courte des prérequis';
            case 'product_cost':
                return 'Coût de la formation';
            case 'product_access':
                return "Modalités d'accès";
            case 'product_success_rate':
                return "Taux de réussite";
            case 'product_success_rate_description':
                return "Description du taux de réussite";
            case 'product_professional_integration_rate_description':
                return "Description du taux d'insertion professionnelle";
            case 'product_professionnal_integration_rate':
                return "Taux d'insertion professionnelle";
            case 'product_contacts':
                return "Email de contact public";
            default:
                return $type;
        }
    }

    function processData($linkObject, $type = 'CERTIFICATION')
    {
        $result = ['title' => $linkObject['title']];
        if (isset($linkObject['is_visible'])) {
            $result['is_visible'] = $linkObject['is_visible'];
        }
        if (isset($linkObject['external_code']) && !empty($linkObject['external_code'])) {
            $result['external_code'] = $linkObject['external_code'];
        }
        switch ($type) {
            case 'CERTIFICATION':
                if (isset($linkObject['blocks'])) {
                    $result['blocks'] = array_map(function ($block) {
                        return $this->processData($block, 'BLOCK');
                    }, $linkObject['blocks'] ?? []);
                    break;
                } else {
                    $result['blocks'] = array_map(function ($block) {
                        return $this->processData($block, 'BLOCK');
                    }, $linkObject['blocs'] ?? []);
                    break;
                }
            case 'BLOCK':
                if (isset($linkObject['skills'])) {
                    $result['skills'] = array_map(function ($skill) {
                        return $this->processData($skill, 'SKILL');
                    }, $linkObject['skills'] ?? []);
                    break;
                } else {
                    $result['skills'] = array_map(function ($skill) {
                        return $this->processData($skill, 'SKILL');
                    }, $linkObject['competences'] ?? []);
                    break;
                }
            case 'SKILL':
                if (isset($linkObject['modules'])) {
                    $result['modules'] = array_map(function ($module) {
                        return $this->processData($module, 'MODULE');
                    }, $linkObject['modules'] ?? []);
                    break;
                } else {
                    $result['modules'] = array_map(function ($module) {
                        return $this->processData($module, 'MODULE');
                    }, $linkObject['modules'] ?? []);
                    break;
                }
            case 'MODULE':
                $result['fields'] = [];
                foreach ($linkObject['fields'] ?? [] as $field) {
                    if ($field['field_type'] === 'goals') {
                        $result['fields']['goals'] = $field['content'] ?? null;
                    } elseif ($field['field_type'] === 'program') {
                        $result['fields']['program'] = $field['content'] ?? null;
                    } elseif ($field['field_type'] === 'method') {
                        $result['fields']['method'] = $field['content'] ?? null;
                    }
                }
                break;
            default:
                throw new Error("Type $type non supporté");
        }
        return $result;
    }

    public function processProgramData($data, $type = 'PROGRAM')
    {
        if (!isset($data['name'])) {
            return;
        }
        $result = ['name' => $data['name'], 'value' => $data['value'] ?? null];
        switch ($type) {
            case 'PROGRAM':
                $result['sections'] = array_map(function ($section) {
                    return $this->processProgramData($section, 'SECTION');
                }, $data['sections'] ?? []);
                break;

            case 'SECTION':
                $result['chapters'] = array_map(function ($chapter) {
                    return $this->processProgramData($chapter, 'CHAPTER');
                }, $data['chapters'] ?? []);
                break;

            case 'CHAPTER':
                if (isset($data['type'])) {
                    switch ($data['type']) {
                        case 'certification':
                            $result['type'] = 'certification';
                            $result['blocks'] = array_map(function ($block) {
                                return $this->processProgramData($block, 'BLOCK');
                            }, $data['blocks'] ?? []);
                            break;
                        case 'block':
                            return $this->processProgramData($data, 'BLOCK');
                        case 'skill':
                            return $this->processProgramData($data, 'SKILL');
                        case 'module':
                            return $this->processProgramData($data, 'MODULE');
                    }
                }
                break;

            case 'BLOCK':
                $result['type'] = 'block';
                $result['skills'] = array_map(function ($skill) {
                    return $this->processProgramData($skill, 'SKILL');
                }, $data['skills'] ?? []);
                break;

            case 'SKILL':
                $result['type'] = 'skill';
                $result['modules'] = array_map(function ($module) {
                    return $this->processProgramData($module, 'MODULE');
                }, $data['modules'] ?? []);
                break;

            case 'MODULE':
                $result['type'] = 'module';
                $result['default_value'] = $data['default_value'] ?? null;
                $result['is_visible'] = $data['is_visible'] ?? null;
                break;

            default:
                throw new Error("Type $type non supporté");
        }
        return $result;
    }

    public function processProductData($datas, $type = 'DURATION_FORM')
    {
        foreach ($datas as $data) {
            $result = ['title' => $data['name'] ?? null, 'value' => $data['value'] ?? null];
            switch ($type) {
                case 'DURATION_FORM':
                    if (isset($data['type'])) {
                        switch ($data['type']) {
                            case 'certification':
                                $result['type'] = 'certification';
                                $result['blocks'] = array_map(function ($block) {
                                    return $this->processProgramData($block, 'BLOCK');
                                }, $data['blocks'] ?? []);
                                break;
                            case 'block':
                                return $this->processProgramData($data, 'BLOCK');
                            case 'skill':
                                return $this->processProgramData($data, 'SKILL');
                            case 'module':
                                return $this->processProgramData($data, 'MODULE');
                        }
                    }
                    break;
                case 'CERTIFICATION':
                    $result['type'] = 'certification';
                    $result['is_visible'] = $data['is_visible'] ?? null;
                    $result['hasChange'] = $data['hasChange'] ?? null;
                    $result['blocks'] = array_map(function ($block) {
                        return $this->processProductData($block, 'BLOCK');
                    }, $data['blocks'] ?? []);
                    break;

                case 'BLOCK':
                    $result['type'] = 'block';
                    $result['is_visible'] = $data['is_visible'] ?? null;
                    $result['hasChange'] = $data['hasChange'] ?? null;
                    $result['skills'] = array_map(function ($skill) {
                        return $this->processProductData($skill, 'SKILL');
                    }, $data['skills'] ?? []);
                    break;

                case 'SKILL':
                    $result['type'] = 'skill';
                    $result['is_visible'] = $data['is_visible'] ?? null;
                    $result['hasChange'] = $data['hasChange'] ?? null;
                    $result['modules'] = array_map(function ($module) {
                        return $this->processProductData($module, 'MODULE');
                    }, $data['modules'] ?? []);
                    break;

                case 'MODULE':
                    $result['type'] = 'module';
                    $result['default_value'] = $data['default_value'] ?? null;
                    $result['is_visible'] = $data['is_visible'] ?? null;
                    break;

                default:
                    throw new Error("Type $type non supporté");
            }

            return $result;
        }
    }
}
