<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\CommercialOffer;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

// Useful for the moment
class ClientController extends Controller
{

    /**
     * @OA\Put(
     *     path="/config/clients/{id}",
     *     summary="Mise à jour d'un client",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du client",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Renault")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Client mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Client updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=2),
     *                 @OA\Property(property="name", type="string", example="Renault")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation échouée",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=400),
     *             @OA\Property(property="message", type="string", example="Validation failed"),
     *             @OA\Property(property="errors", type="object")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Client non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Client not found")
     *         )
     *     )
     * )
     */

    // Update a client
    // public function updateClient(Request $request, $id)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'name' => 'required|string|max:255',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json([
    //             'status' => 400,
    //             'message' => 'Validation failed',
    //             'errors' => $validator->errors(),
    //         ]);
    //     }

    //     $client = CommercialOffer::find($id);
    //     if (!$client) {
    //         return response()->json([
    //             'status' => 404,
    //             'message' => 'Client not found',
    //         ]);
    //     }

    //     $client->update($request->only(['name']));

    //     return response()->json([
    //         'status' => 200,
    //         'message' => 'Client updated successfully',
    //         'content' => $client,
    //     ]);
    // }




    /**
     * @OA\Post(
     *     path="/config/clients",
     *     summary="Création d'un client",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Total Energies")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Client créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Client created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=8),
     *                 @OA\Property(property="name", type="string", example="Total Energies")
     *             )
     *         )
     *     ),
     *     @OA\Response(
     *         response=400,
     *         description="Validation échouée",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=400),
     *             @OA\Property(property="message", type="string", example="Validation failed"),
     *             @OA\Property(property="errors", type="object")
     *         )
     *     )
     * )
     */
    // public function createClient(Request $request)
    // {
    //     $validator = Validator::make($request->all(), [
    //         'name' => 'required|string|max:255',
    //     ]);

    //     if ($validator->fails()) {
    //         return response()->json([
    //             'status' => 400,
    //             'message' => 'Validation failed',
    //             'errors' => $validator->errors(),
    //         ]);
    //     }

    //     $client = new CommercialOffer();
    //     $client->name = $request->input('name');
    //     $client->save();

    //     return response()->json([
    //         'status' => 201,
    //         'message' => 'Client created successfully',
    //         'content' => $client,
    //     ]);
    // }
}
