<?php

namespace App\Http\Resources;

use App\Models\CertificationType;
use App\Models\Certifier;
use App\Models\Historie;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class CertificationRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $certificationType = CertificationType::find($this->certification_type_id);
        $type = $certificationType !== null ? $certificationType->name : null;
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
            'public_type' => $this->public_type,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'level' => $this->level,
            'certif_type' => $type,
            'blocks' => $this->includeChildren ? new BlockCollection($this->blocks, true) : null,
            'created_by' => new UserResource(User::find($this->created_by)),

        ];
    }
}
