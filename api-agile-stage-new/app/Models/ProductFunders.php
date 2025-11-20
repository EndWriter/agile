<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ProductFunders extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    public $incrementing = false;

    use HasFactory;

    public function product() 
    {
        return $this->belongsTo(Product::class, 'product_id');
    }

    protected function setKeysForSaveQuery($query)
    {
        $keys = $this->getKey();

        if (!is_array($keys)) {
            throw new \Exception("Composite primary key not properly defined.");
        }

        foreach ($keys as $key) {
            $query->where($key, '=', $this->getAttribute($key));
        }

        return $query;
    }

    public function getKey()
    {
        return [
            'type_id' => $this->getAttribute('type_id'),
            'product_id' => $this->getAttribute('product_id'),
        ];
    }

    public function getIncrementing()
    {
        return false;
    }

    public function getKeyName()
    {
        return ['type_id', 'product_id'];
    }

    public static function findComposite(array $ids)
    {
        return static::where('type_id', $ids['type_id'])
                    ->where('product_id', $ids['product_id'])
                    ->first();
    }

}
