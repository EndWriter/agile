<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DomainRessource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $this->logo = $this->logo !== null ?  stream_get_contents($this->logo) : null;

        return [
            "id" => $this->id,
            "name" => $this->name,
            "code" => $this->code,
            "logo" => $this->logo,
        ];
    }
}
