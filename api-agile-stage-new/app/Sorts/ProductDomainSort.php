<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class ProductDomainSort implements Sort
{

    public function __invoke(Builder $query, bool $descending, string $property)

    {
        $direction = $descending ? 'desc' : 'asc';
        $query
            ->orderBy("formations.domain_id", $direction);
    }
}
