<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class Block
 *
 * @OA\Schema(
 *    schema="Block",
 *    required={"title",  "competences"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=1),
 *    @OA\Property(property="title", type="string", example="John"),
 *    @OA\Property(property="internal_code", type="string", example="BLOC1258"),
 *    @OA\Property(property="external_code", type="string", example="EXTBLOC1258"),
 *    @OA\Property(property="certifier", type="string", example="UIMM"),
 *    @OA\Property(property="external_url", type="string", format="url", example="https://www.francecompetences.fr/"),
 *    @OA\Property(property="external_end_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="external_creation_date", type="data", example="01/12/1994"),
 *    @OA\Property(property="status", type="string", example="brouillon"),
 *      
 *    @OA\Property(property="created_by", type="integer", readOnly=true, example="1"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 *

 */
class Block extends Model
{


    use HasFactory;

    public function skills()
    {
        return $this->belongsToMany(Skill::class, 'block_skills')
            ->withPivot('order')
            ->orderBy("block_skills.order");
    }

    public function certifications()
    {
        return $this->belongsToMany(Certification::class, 'certification_blocks')->withPivot('order');
    }

    // Function to handle all the left join of block table
    public function scopeWithLinkedData($query)
    {

        return $query->leftJoin("certifiers", "blocks.certifier_id", "=", "certifiers.id")
            ->groupBy(['blocks.id', 'certifiers.name']);
    }

    public function getReturnBlock()
    {
        $block = Block::withLinkedData()
            ->where('blocks.id', '=', $this->id)
            ->groupBy('blocks.id')
            ->first(["blocks.*"]);


        return $block;
    }
}
