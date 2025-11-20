<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class CertificationCollection extends CustomCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
        return 
            $this->collection->map(function ($certification) {
                return new CertificationRessource($certification, $this->includeChildren);
            })->toArray();
    }
}
