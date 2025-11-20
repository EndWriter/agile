<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * @OA\Schema(
 *     schema="Site",
 *     title="Site",
 *     required={"id", "name", "adress", "is_admin"},
 *     @OA\Property(property="id", type="integer", example=1),
 *     @OA\Property(property="name", type="string", example="Pôle Formation UIMM, Reims (Marne)"),
 *     @OA\Property(property="adress", type="string", example="5 Allée des Compagnons, 51100 Reims"),
 *     @OA\Property(property="is_admin", type="boolean", example=false)
 * )
 */

class Site extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;

    use HasFactory;

    public function products()
    {
        return $this->belongsToMany(Product::class, 'product_sites')->withPivot('is_administrating_site', 'is_training_site');
    }
}
