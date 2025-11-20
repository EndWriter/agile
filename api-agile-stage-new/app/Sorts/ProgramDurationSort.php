<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class ProgramDurationSort implements Sort
{

    public function __invoke(Builder $query, bool $descending, string $property)
    
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->orderByRaw("SUM(pm.hours_duration) $direction");

    }
}