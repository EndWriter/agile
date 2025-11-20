<?php

namespace App\Sorts;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Sorts\Sort;

class ProductFundersSort implements Sort
{
    public function __invoke(Builder $query, bool $descending, string $property)
    {
        $direction = $descending ? 'desc' : 'asc';
        $query->leftJoin('product_funders', 'products.id', '=', 'product_funders.product_id')
        ->leftJoin('funders', 'product_funders.funder_id', '=', 'funders.id');
        $query->orderBy("funders.name", $direction)->groupBy("funders.name");
    }
}
