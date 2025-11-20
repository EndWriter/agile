<?php

namespace App\Models;

use App\Http\Controllers\HelperController;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Module
 *
 * @OA\Schema(
 *    schema="Module",
 *    required={"title"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=1),
 *    @OA\Property(property="title", type="string", example="John"),
 *    @OA\Property(property="internal_code", type="string", example="BLOC1258"),
 *    @OA\Property(property="domain_id", type="integer", example="1"),
 *    @OA\Property(property="half_day_duration", type="float", example="2.5"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *    @OA\Property(property="fields", type="array", @OA\Items(oneOf={ @OA\Schema(type="string")})),
 *      
 *    @OA\Property(property="created_by", type="integer", readOnly=true, example="1"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 *

 */
class Module extends Model
{

    use HasFactory;

    public function fields()
    {
        return $this->hasMany(ModuleField::class)->leftJoin("field_types", "module_fields.field_type_id", "=", "field_types.id")
            ->orderByRaw("
        CASE field_types.name
        WHEN 'module_goals' THEN 2
        WHEN 'module_method' THEN 3
        WHEN 'module_program' THEN 4
        ELSE 22
        END");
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

    public function skills()
    {
        return $this->belongsToMany(Skill::class, 'skill_modules')->withPivot('order');; // Explicitly specify 'skill_modules'
    }

    public function teachingModalityType()
    {
        return $this->belongsTo(TeachingModalityType::class, 'teaching_modality_type_id');
    }
    public function domain()
    {
        return $this->belongsTo(Domain::class);
    }

    public function hourType()
    {
        return $this->belongsTo(HourType::class);
    }

    public function moduleType()
    {
        return $this->belongsTo(ModuleType::class);
    }
}
