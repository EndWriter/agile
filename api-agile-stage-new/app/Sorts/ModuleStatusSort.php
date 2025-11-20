<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class ModuleStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN modules.status = 'valide' THEN 2
            WHEN modules.status = 'en_cours' THEN 3
            WHEN modules.status = 'brouillon' THEN 4
            WHEN modules.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}
