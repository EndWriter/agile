<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class CertificationStatusSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("
        CASE 
            WHEN certifications.status = 'valide' THEN 2
            WHEN certifications.status = 'en_cours' THEN 3
            WHEN certifications.status = 'brouillon' THEN 4
            WHEN certifications.status = 'archive' THEN 5
            ELSE 6
        END $direction
        ");
    }
}
