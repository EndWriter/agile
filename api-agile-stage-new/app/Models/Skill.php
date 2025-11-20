<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Skill
 *
 * @OA\Schema(
 *    schema="Skill",
 *    required={"title",  "modules"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=1),
 *    @OA\Property(property="title", type="string", example="John"),
 *    @OA\Property(property="internal_code", type="string", example="BLOC1258"),
 *    @OA\Property(property="external_code", type="string", example="EXTBLOC1258"),
 *    @OA\Property(property="certifier", type="string", example="UIMM"),
 *    @OA\Property(property="external_url", type="string", format="url", example="https://www.francecompetences.fr/"),
 *    @OA\Property(property="external_end_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="external_creation_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *    @OA\Property(property="modules", type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Module")})),
 *      
 *    @OA\Property(property="created_by", type="integer", readOnly=true, example="1"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 *

 */
class Skill extends Model
{

    use HasFactory;

    public function modules()
    {
        return $this->belongsToMany(Module::class, 'skill_modules')
            ->withPivot('order')
            ->orderBy("skill_modules.order");
    }

    public function blocks()
    {
        return $this->belongsToMany(Block::class, 'block_skills');
    }

    public function certifier()
    {
        return $this->belongsTo(Certifier::class, null, 'certifier_id');
    }


    // Function to handle all the left join of skill table
    public function scopeWithLinkedData($query)
    {

        return $query->leftJoin("skill_modules", "skills.id", "=", "skill_modules.skill_id")
            ->leftJoin("modules", "skill_modules.module_id", "=", "modules.id");
    }

    public function getReturnSkill()
    {
        $skill = Skill::withLinkedData()
            ->where('skills.id', '=', $this->id)
            ->groupBy('skills.id')
            ->first(["skills.*"]);


        return $skill;
    }
}
