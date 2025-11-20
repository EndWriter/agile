<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\ResourceCollection;

class CustomCollection extends ResourceCollection
{
    protected $includeChildren;
    public function __construct($resource, $includeChildren = false)
    {
        parent::__construct($resource);
        $this->resource = $this->collectResource($resource);
        $this->includeChildren = $includeChildren;
    }
}
