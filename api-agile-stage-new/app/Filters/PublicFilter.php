<?php
namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class PublicFilter implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array return
        if (!is_array($value)) {
            $value = [$value];
        }       
        return $query
            ->whereIn('public', $value);
    }
}
