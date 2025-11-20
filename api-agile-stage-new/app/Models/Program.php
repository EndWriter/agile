<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Program
 *
 * @OA\Schema(
 *    schema="Program",
 *    required={"title", "owner", "status", "public_type", "domain", "sections"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=55),
 *    @OA\Property(property="title", type="string", example="test"),
 *    @OA\Property(property="owner", type="object", ref="#/components/schemas/User"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *    @OA\Property(property="public_type", type="string", example="FI"),
 *    @OA\Property(property="domain", type="string", example="Technologie"),
 *    @OA\Property(property="offer", type="string", example="La Fonte Ardennaise"),
 *    @OA\Property(property="clientwise_status", type="string", example="Not sent"),
 *    @OA\Property(property="sections", type="array", @OA\Items(
 *        @OA\Property(property="section", type="object", 
 *            @OA\Property(property="id", type="integer", example=1),
 *            @OA\Property(property="name", type="string", example="Pages de garde"),
 *            @OA\Property(property="order", type="integer", example=1)
 *        ),
 *        @OA\Property(property="chapters", type="array", @OA\Items(
 *            @OA\Property(property="id", type="integer", example=434),
 *            @OA\Property(property="program_id", type="integer", example=55),
 *            @OA\Property(property="section_order", type="integer", example=0),
 *            @OA\Property(property="type", type="string", example="Front cover"),
 *            @OA\Property(property="title", type="string", example="Couverture"),
 *            @OA\Property(property="is_visible", type="boolean", example=true),
 *            @OA\Property(property="section_id", type="integer", example=1),
 *            @OA\Property(property="json", type="object", nullable=true),
 *            @OA\Property(property="hours_duration", type="number", nullable=true),
 *            @OA\Property(property="product_id", type="integer", nullable=true)
 *        ))
 *    )),
 *    @OA\Property(property="internal_code", type="string", example="FT25040903"),
 *    @OA\Property(property="last_modif", type="string", format="date-time", example="2025-05-05T08:22:37.000000Z"),
 *    @OA\Property(property="duration", type="number", example=0),
 *    @OA\Property(property="created_by", type="object", ref="#/components/schemas/User"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 */
class Program extends Model
{

    use HasFactory;

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function chapters()
    {
        return $this->hasMany(ProgramChapter::class);
    }

    public function commercial_offer()
    {
        return $this->hasOne(CommercialOffer::class);
    }

}
