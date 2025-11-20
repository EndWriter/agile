<?php

namespace App\Models;

use App\Http\Controllers\HelperController;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\DB;

/**
 * Class Formation
 *
 * @OA\Schema(
 *    schema="Formation",
 *    required={"title", "competences"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=90),
 *    @OA\Property(property="title", type="string", example="Equipier de première intervention - Manipulation extincteurs"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *    @OA\Property(property="is_custom", type="boolean", example=false),
 *    @OA\Property(property="internal_code", type="string", nullable=true, example=null),
 *    @OA\Property(property="external_code", type="string", nullable=true, example=null),
 *    @OA\Property(property="type", type="string", example="MODULE"),
 *    @OA\Property(property="is_long_formation", type="boolean", example=false),
 *    @OA\Property(property="public_type", type="array", @OA\Items(
 *        @OA\Property(property="id", type="integer", example=2),
 *        @OA\Property(property="name", type="string", example="FC")
 *    )),
 *    @OA\Property(property="accreditation_month_duration", type="integer", nullable=true, example=null),
 *    @OA\Property(property="short_title", type="string", nullable=true, example=null),
 *    @OA\Property(property="domain", type="string", example="Management"),
 *    @OA\Property(property="subdomain", type="string", example="Formations règlementaires"),
 *    @OA\Property(property="sites", type="array", @OA\Items(
 *        @OA\Property(property="id", type="integer", example=3),
 *        @OA\Property(property="name", type="string", example="Pôle Formation UIMM, Donchery (Ardennes)")
 *    )),
 *    @OA\Property(property="level", type="integer", nullable=true, example=null),
 *    @OA\Property(property="level_description", type="string", nullable=true, example=null),
 *    @OA\Property(property="multisites_constraints", type="string", nullable=true, example=null),
 *    @OA\Property(property="last_modif", type="string", format="date-time", example="2025-04-09T07:43:05.000000Z"),
 *    @OA\Property(property="duration", type="number", format="float", example=3.5),
 *    @OA\Property(property="fields", format="array", example="ex"),
 *    @OA\Property(property="link_object", type="object", ref="#/components/schemas/Module"),
 *    @OA\Property(property="created_by", type="object", ref="#/components/schemas/User"),
 *    @OA\Property(property="certif_type", type="string", nullable=true, example=null),
 *    @OA\Property(property="blocs", type="array", @OA\Items(ref="#/components/schemas/Block")),
 *    @OA\Property(property="modules", type="array", @OA\Items(ref="#/components/schemas/Module")),
 *    @OA\Property(property="competences", type="array", @OA\Items(ref="#/components/schemas/Skill")),
 *    @OA\Property(property="certifications", type="array", @OA\Items(ref="#/components/schemas/Certification")),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 */

class Formation extends Model
{
    use HasFactory;



    public function element()
    {
        return $this->hasOne(FormationElement::class, 'formation_id');
    }

    public function domain()
    {
        return $this->belongsTo(Domain::class);
    }

    public function subDomain()
    {
        return $this->belongsTo(SubDomain::class);
    }

    public function sites()
    {
        return $this->belongsToMany(Site::class, "formation_sites")->withPivot('is_administrating_site', 'is_training_site');
    }

    public function publicTypes()
    {
        return $this->belongsToMany(PublicType::class, "formation_public_types");
    }

    public function justFields()
    {
        return $this->hasMany(FormationField::class);
    }


    public function fields()
    {
        $fields = $this->hasMany(FormationField::class)->leftJoin("field_types", "formation_fields.field_type_id", "=", "field_types.id")
            ->orderByRaw("
        CASE field_types.name
                WHEN 'formation_long_objectives' THEN 2
                WHEN 'formation_objectives' THEN 3
                WHEN 'formation_long_program' THEN 4
                WHEN 'formation_program' THEN 5
                WHEN 'formation_long_method' THEN 6
                WHEN 'formation_method' THEN 7
                WHEN 'formation_training_benefits' THEN 8
                WHEN 'formation_handicap' THEN 9
                WHEN 'formation_delay' THEN 10
                WHEN 'formation_duration' THEN 11
                WHEN 'formation_training_pace' THEN 12
                WHEN 'formation_long_evaluation' THEN 13
                WHEN 'formation_evaluation' THEN 14
                WHEN 'formation_validation' THEN 15
                WHEN 'formation_long_job_description' THEN 16
                WHEN 'formation_job_description' THEN 17
                WHEN 'formation_long_practical_applications' THEN 18
                WHEN 'formation_practical_applications' THEN 19
                WHEN 'formation_career_opportunities' THEN 20
                WHEN 'formation_further_study' THEN 21
                ELSE 22
            END");


        return $fields;
    }
    public function getFieldsWithTitles()
    {
        $fields = $this->fields()->get(); // Fetch the data

        $helperController = new HelperController();

        foreach ($fields as $field) {
            $field->setAttribute('title', $helperController->transformTypeIntoLabel($field->name));
            $field->setAttribute('content', $field->content);
        }

        return $fields;
    }

    public function scopeWithLinkedData($query)
    {
        return $query
            ->join("domains", "formations.domain_id", "=", "domains.id")
            ->join("formation_public_types", "formation_public_types.formation_id", "=", "formations.id")
            ->join("public_types", "public_types.id", "=", "formation_public_types.public_type_id")
            ->leftJoin("formation_elements", "formations.id", "=", "formation_elements.formation_id")
            ->leftJoin("certification_blocks", "formation_elements.certification_id", "=", "certification_blocks.certification_id")
            ->leftJoin("certifications", "formation_elements.certification_id", "=", "certifications.id")
            ->leftJoin("block_skills", function ($join) {
                $join->on("certification_blocks.block_id", "=", "block_skills.block_id")
                    ->orOn("formation_elements.block_id", "=", "block_skills.block_id");
            })
            ->leftJoin("skill_modules", function ($join) {
                $join->on("block_skills.skill_id", "=", "skill_modules.skill_id")
                    ->orOn("formation_elements.skill_id", "=", "skill_modules.skill_id");
            })
            ->leftJoin("modules", function ($join) {
                $join->on("skill_modules.module_id", "=", "modules.id")
                    ->orOn("formation_elements.module_id", "=", "modules.id");
            });
    }

    public function getReturnFormation()
    {
        $formation = Formation::withLinkedData()
            ->where('formations.id', '=', $this->id)
            ->groupBy(['formations.id', 'certifications.external_code', 'formation_elements.type', "domains.name",  "formations.created_at"])
            ->first([
                "formations.*",
                "formations.created_at as last_modif",
                DB::raw('STRING_AGG(DISTINCT public_types.name, \', \') as public_type'),
                "formation_elements.type as type",
                DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0)* 1.75, modules.hours_duration, 0)::float)  as hours_duration"),
                "certifications.external_code as external_code",
                "domains.name as domain"
            ]);


        return $formation;
    }
}
