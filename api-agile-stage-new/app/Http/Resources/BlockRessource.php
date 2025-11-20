<?php

namespace App\Http\Resources;

use App\Models\Certifier;
use App\Models\Historie;
use App\Models\Skill;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;

class BlockRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */

    public function toArray(Request $request): array
    {
        $skills = [];
        // Find skills leaked if include children is active
        if ($this->includeChildren) {
            $idsArray = $this->skills()->pluck('id')->toArray();
            // If the skills are not empty, we fetch them with linked data
            if (!empty($idsArray)) {
                $skills = Skill::withLinkedData()
                    ->leftJoin("block_skills", "skills.id", "=", "block_skills.skill_id")
                    ->orderBy("block_skills.order")
                    ->groupBy(['skills.id', 'block_skills.order'])
                    ->whereIn('skills.id', $idsArray)
                    ->where('block_skills.block_id', '=', $this->id)
                    ->get([
                        "skills.*",
                        "block_skills.order as order",
                        DB::raw("SUM( COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration,  0)::float)  as hours_duration")
                    ]);
                $skills = $skills->unique('id');
            }
        }
        return [

            'id' => $this->id,
            'title' => $this->title,
            'origin' => $this->origin,
            'internal_code' => $this->internal_code,
            'certifier' => Certifier::find($this->certifier_id) !== null ? Certifier::find($this->certifier_id)->name : null,
            'status' => $this->status,
            'external_url' => $this->external_url,
            'external_creation_date' => $this->external_creation_date,
            // 'specific_code' => $this->specific_code,
            'external_end_date' => $this->external_end_date,
            'external_code' => $this->external_code,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            "order" => $this->includeChildren ? $this->getOriginal('pivot_order') : null,
            'skills' => $this->includeChildren ? new SkillCollection($skills, $this->includeChildren) : null,
            'created_by' => new UserResource(User::find($this->created_by)),


        ];
    }
}
