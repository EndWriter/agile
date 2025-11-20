<?php

namespace App\Traits;

trait SearchableTrait
{
    public function scopeSearch($query, $search)
    {
        return $query->whereSearch([
            'first_name',
            'last_name',
        ], $search);
    }

    public function scopeWhereLike($query, $column, $value)
    {
        return $query->where($column, $this->getLikeOperator(), "%$value%");
    }

    public function scopeOrWherelike($query, $column, $value)
    {
        return $query->orWhere($column, $this->getLikeOperator(), "%$value%");
    }

    public function scopeWhereSearch($query, $columns, $value)
    {
        if (!$value) return $query;

        return $query->where(function ($query) use ($columns, $value) {
            foreach ($columns as $column) {
                $query->orWherelike($column, $value);
            }
        });
    }

    protected function getLikeOperator() : string
    {
        // postgresql use ilike instead of like
        if (config('database.default') === 'pgsql') {
            return 'ILIKE';
        }

        return 'LIKE';
    }

}
