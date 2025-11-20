<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;


class FormationStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN formations.status = 'publie' THEN 1
            WHEN formations.status = 'valide' THEN 2
            WHEN formations.status = 'en_cours' THEN 3
            WHEN formations.status = 'brouillon' THEN 4
            WHEN formations.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}
