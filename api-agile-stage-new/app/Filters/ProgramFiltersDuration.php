<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class ProgramFiltersDuration implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array return
        if (!is_array($value)) {
            return;
        }
        return $query
            ->havingRaw("SUM(pm.hours_duration) BETWEEN ? AND ?", [$value[0], $value[1]]);
    }
}
