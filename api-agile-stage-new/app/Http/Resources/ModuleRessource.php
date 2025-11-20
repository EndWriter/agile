<?php

namespace App\Http\Resources;

use App\Http\Controllers\HelperController;
use App\Models\Domain;
use App\Models\Historie;
use App\Models\HourType;
use App\Models\ModuleField;
use App\Models\ModuleType;
use App\Models\TeachingModalityType;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ModuleRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $teachingModalityType = null;
        if ($this->includeChildren && $this->teaching_modality_type_id) {
            $teachingModalityTypeItem = TeachingModalityType::find($this->teachingModalityType)->first();
            if ($teachingModalityTypeItem) {
                $teachingModalityType = $teachingModalityTypeItem->name;
            }
        }

        $hour_type = null;
        if ($this->hour_type_id !== null) {
            $hour_type = HourType::find($this->hour_type_id);
            $hour_type = $hour_type->name;
        }

        $module_type = null;
        if ($this->module_type_id !== null) {
            $module_type = ModuleType::find($this->module_type_id);
            $module_type = $module_type->name;
        }

        return [
            'id' => $this->id,
            'title' => $this->title,
            'short_title' => $this->short_title,
            'internal_code' => $this->internal_code,
            'teaching_modality_type' => $teachingModalityType,
            'is_custom' => $this->is_custom,
            'quarter_day_duration' => $this->quarter_day_duration,
            'hours_duration' => $this->hours_duration,
            'status' => $this->status,
            'fields' => $this->includeChildren ? $this->getFieldsWithTitles() : null,
            "order" => $this->includeChildren ? $this->getOriginal('pivot_order') : null,
            'domain' => Domain::find($this->domain_id)->name,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'domain_id' => $this->domain_id,
            'created_by' => new UserResource(User::find($this->created_by)),
            'hour_types' => $hour_type,
            'module_types' => $module_type,
            // 'hour_type' => HourType::find($this->hour_type_id)->name,
            // 'module_type' => ModuleType::find($this->module_type_id)->name,

        ];
    }
}
