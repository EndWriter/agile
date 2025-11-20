<?php

namespace App\Http\Resources;

use App\Models\Certifier;
use App\Models\Historie;
use App\Models\Module;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class SkillRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */

    public function toArray(Request $request): array
    {
        
        return [
            'id' => $this->id,
            'title' => $this->title,
            'origin' => $this->origin,
            'internal_code' => $this->internal_code,
            'certifier' => $this->certifier_id !== null  ? Certifier::find($this->certifier_id)->name : null,
            'status' => $this->status,
            'external_url' => $this->external_url,
            'external_end_date' => $this->external_end_date,
            'external_creation_date' => $this->external_creation_date,
            'external_code' => $this->external_code,
            'hours_duration' => (float) $this->hours_duration,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            "order" => $this->includeChildren ? $this->getOriginal('pivot_order') : null,
            'modules' => $this->includeChildren ? new ModuleCollection($this->modules, true) : null,
            'created_by' => new UserResource(User::find($this->created_by)),

        ];
    }
}
