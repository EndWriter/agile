<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class CustomJsonResource extends JsonResource
{
    protected $includeChildren;
    public function __construct($resource, $includeChildren = false)
    {
        $this->resource = $resource;
        $this->includeChildren = $includeChildren;
    }
}
