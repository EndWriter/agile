<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Certification
 *
 * @OA\Schema(
 *    schema="Certification",
 *    required={"title",  "blocs"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=1),
 *    @OA\Property(property="title", type="string", example="John"),
 *    @OA\Property(property="internal_code", type="string", example="BLOC1258"),
 *    @OA\Property(property="external_code", type="string", example="EXTBLOC1258"),
 *    @OA\Property(property="certifier", type="string", example="UIMM"),
 *    @OA\Property(property="external_url", type="string", format="url", example="https://www.francecompetences.fr/"),
 *    @OA\Property(property="external_end_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="external_creation_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="public_type", type="string", example="FI"),
 *    @OA\Property(property="level", type="integer", example="5"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *    @OA\Property(property="blocs", type="array", @OA\Items(oneOf={ @OA\Schema(ref="#/components/schemas/Block")})),
 *      
 *    @OA\Property(property="created_by", type="integer", readOnly=true, example="1"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 *

 */
class Certification extends Model
{



    use HasFactory;

    public function blocks()
    {
        return $this->belongsToMany(Block::class, 'certification_blocks')
            ->withPivot('order')
            ->orderBy('certification_blocks.order');
    }

    public function type()
    {
        return $this->belongsTo(CertificationType::class);
    }

    // Function to handle all the left join of certification table
    public function scopeWithLinkedData($query)
    {

        return $query
            ->leftJoin("certifiers", "certifications.certifier_id", "=", "certifiers.id")
            ->leftJoin("certification_types", "certifications.certification_type_id", "=", "certification_types.id")
            ->groupBy(['certifications.id', 'certifiers.name', "certification_types.name"]);
    }

    public function getReturnCertification()
    {
        $certification = Certification::withLinkedData()
            ->where('certifications.id', '=', $this->id)
            ->groupBy('certifications.id')
            ->first(["certifications.*"]);


        return $certification;
    }
}
