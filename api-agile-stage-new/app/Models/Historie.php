<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

/**
 * Class History
 *
 * @OA\Schema(
 *    schema="History",
 *    required={"title", "historique"},
 *    @OA\Property(
 *        property="content",
 *        type="object",
 *        readOnly=true,
 *        example={
 *            "data": {
 *                {
 *                    "date": "2023-10-01T08:45:00Z",
 *                    "user": "John Doe",
 *                    "id": 1
 *                },
 *                 {       
 *                    "date": "2023-10-01T09:15:05Z",
 *                    "user": "John Doe",
 *                    "id": 2
 *                }
 *            },
 *            "object": "Aperçu de l'élément lié"
 *        }
 *    )
 * )
 */
class Historie extends Model
{
    const UPDATED_AT = null;
    const CREATED_AT = null;
    use HasFactory;

    public function user()
    {
        return $this->belongsTo(User::class);
    }
}
