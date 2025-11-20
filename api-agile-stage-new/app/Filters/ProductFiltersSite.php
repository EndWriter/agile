<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class ProductFiltersSite implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array place into one to always got an array
        if (!is_array($value)) {
            $value = [$value];
        }
        // Replace all '/' by ',' in the array
        $value = str_replace('/', ',', $value);

        // LeftJoin the two tables 
        $query->leftJoin('formation_sites', 'products.formation_id', '=', 'formation_sites.formation_id')
            ->leftJoin('sites', 'formation_sites.site_id', '=', 'sites.id');
        // Search in the array
        return $query->whereIn("sites.name", $value);
    }
}
