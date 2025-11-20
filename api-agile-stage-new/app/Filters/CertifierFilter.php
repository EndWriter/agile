<?php
namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class CertifierFilter implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array place into one to always got an array
        if (!is_array($value)) {
            $value = [$value];
        }
        // Replace all '/' by ',' in the array
        $value = str_replace('/', ',', $value);
        
        // Search in the array
        return $query->whereIn("certifiers.name", $value);
    }
}
