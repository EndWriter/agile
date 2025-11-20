<?php
namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;
class FiltersFunders implements Filter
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
        $query->leftJoin('product_funders', 'products.id', '=', 'product_funders.product_id')
        ->leftJoin('funders', 'product_funders.funder_id', '=', 'funders.id');
        // Search in the array
        return $query->whereIn("funders.name", $value);
    }
}
