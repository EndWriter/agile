<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;


class BlockStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN blocks.status = 'valide' THEN 2
            WHEN blocks.status = 'en_cours' THEN 3
            WHEN blocks.status = 'brouillon' THEN 4
            WHEN blocks.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}
