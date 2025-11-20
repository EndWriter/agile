<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\HourType;
use App\Models\ModuleType;
use Illuminate\Http\Request;

class HourTypeController extends Controller {

    /**
     * @OA\Get(
     *     path="/config/hour_types",
     *     summary="Liste des types d'horaires",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des types d'horaires",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                  @OA\Property(property="id", type="integer", example=2),
     *                 @OA\Items(type="string", example="E-learning"),
     * 
     *             )
     *         )
     *     )
     * )
     */

    public function getHourTypes(Request $request)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => HourType::all(['id', 'name'])
            ]
        );
    }
}
