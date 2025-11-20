<?php

namespace App\Filters;

use Illuminate\Database\Eloquent\Builder;
use Spatie\QueryBuilder\Filters\Filter;

class FormationFilterPublicType implements Filter
{
    public function __invoke(Builder $query, $value, string $property)
    {
        // Normalize the input value to array
        if (!is_array($value)) {
            $value = [$value];
        }

        // Replace all '/' by ',' in the array
        $value = str_replace('/', ',', $value);

        // Add joins only if they don't exist already
        $joins = collect($query->getQuery()->joins ?? [])
            ->pluck('table')
            ->toArray();

        if (!in_array('formation_public_types', $joins)) {
            $query->leftJoin('formation_public_types', 'formations.id', '=', 'formation_public_types.formation_id');
        }

        if (!in_array('public_types', $joins)) {
            $query->leftJoin('public_types', 'formation_public_types.public_type_id', '=', 'public_types.id');
        }

        // Apply the filter once
        return $query->whereIn("public_types.name", $value);
    }
}
