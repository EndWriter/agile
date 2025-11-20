<?php
namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class CommercialFilter implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // if not an array return
        if (!is_array($value)) {
            $value = [$value];
        }       
        $newArray = [];
        foreach($value as $item) {
            $newArray []= ucfirst($item);
        }
        // dd($newArray);
        return $query
            ->whereIn('clientwise_status', $newArray);
    }
}
