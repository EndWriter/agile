<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class ModuleFiltersDuration implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array return
        if (!is_array($value)) {
            return;
        }

        return $query
            ->havingRaw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float) BETWEEN ? AND ?", [$value[0], $value[1]])->groupBy('modules.id');
    }
}
