<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class SkillStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN skills.status = 'valide' THEN 2
            WHEN skills.status = 'en_cours' THEN 3
            WHEN skills.status = 'brouillon' THEN 4
            WHEN skills.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}

