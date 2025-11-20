<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class ProductFiltersDomain implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array place into one to always got an array
        if (!is_array($value)) {
            $value = [$value];
        }
        foreach ($value as $index => $item) {
            $value[$index] = strtoupper($item);
        }
        // Replace all '/' by ',' in the array
        $value = str_replace('/', ',', $value);

        // Search in the array
        return $query->whereIn("formations.domain_id", $value);
    }
}
