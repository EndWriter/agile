<?php

namespace App\Http\Resources;

use App\Models\Block;
use App\Models\Certification;
use App\Models\Module;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class HistoryRessource extends CustomJsonResource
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
            'user' => $this->user->last_name . " " . $this->user->first_name,
            'date' => $this->date
        ];
    }
}
