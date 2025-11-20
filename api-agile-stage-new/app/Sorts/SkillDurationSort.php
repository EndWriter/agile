<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class SkillDurationSort implements Sort
{

    public function __invoke(Builder $query, bool $descending, string $property)

    {
        $direction = $descending ? 'desc' : 'asc';
        $query
            ->orderBy("hours_duration", $direction);
    }
}
