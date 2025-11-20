<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class ModuleDurationSort implements Sort
{

    public function __invoke(Builder $query, bool $descending, string $property)

    {
        $direction = $descending ? 'desc' : 'asc';
        // First sort by whether duration exists, then by actual duration
        $query->orderByRaw("
            CASE 
                WHEN hours_duration IS NOT NULL AND hours_duration > 0 THEN 1
                WHEN quarter_day_duration IS NOT NULL AND quarter_day_duration > 0 THEN 1
                ELSE 0
            END DESC
        ")->orderByRaw("
            CASE 
                WHEN hours_duration IS NOT NULL AND hours_duration > 0 THEN hours_duration
                WHEN quarter_day_duration IS NOT NULL AND quarter_day_duration > 0 THEN quarter_day_duration * 1.75
                ELSE 0
            END {$direction}
        ");
    }
}
