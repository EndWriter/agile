<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\ModuleType;
use Illuminate\Http\Request;

class ModuleTypeController extends Controller {

    /**
     * @OA\Get(
     *     path="/config/module_types",
     *     summary="Liste des types de matière pour un module",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des types  de matière pour un module",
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

    public function getModuleTypes(Request $request)
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => ModuleType::all(['id', 'name'])
            ]
        );
    }
}
