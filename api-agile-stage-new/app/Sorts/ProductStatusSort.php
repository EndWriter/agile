<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;


class ProductStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN products.status = 'publie' THEN 1
            WHEN products.status = 'valide' THEN 2
            WHEN products.status = 'en_cours' THEN 3
            WHEN products.status = 'brouillon' THEN 4
            WHEN products.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}
