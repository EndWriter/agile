<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\Certifier;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CertifierController extends Controller
{
    /**
     * @OA\Get(
     *     path="/config/certifiers",
     *     summary="Liste des certificateurs",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des certificateurs",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=3),
     *                     @OA\Property(property="name", type="string", example="France Compétences")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getCertifiers()
    {
        $certifiers = Certifier::all();
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $certifiers,
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/certifiers",
     *     summary="Création d'un certificateur",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Ministère de l'Éducation Nationale")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Certificateur créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Certifier created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=4),
     *                 @OA\Property(property="name", type="string", example="Ministère de l'Éducation Nationale")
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
    public function createCertifier(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $certifier = new Certifier();
        $certifier->name = $request->input('name');
        $certifier->save();

        return response()->json([
            'status' => 201,
            'message' => 'Certifier created successfully',
            'content' => $certifier,
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/certifiers/update/{id}",
     *     summary="Mise à jour d'un certificateur",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du certificateur",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Ministère du Travail")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Certificateur mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Certifier updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="name", type="string", example="Ministère du Travail")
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
     *         description="Certificateur non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Certifier not found")
     *         )
     *     )
     * )
     */
    // Update a certifier
    public function updateCertifier(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $certifier = Certifier::find($id);
        if (!$certifier) {
            return response()->json([
                'status' => 404,
                'message' => 'Certifier not found',
            ]);
        }

        $certifier->update($request->only(['name']));

        return response()->json([
            'status' => 200,
            'message' => 'Certifier updated successfully',
            'content' => $certifier,
        ]);
    }


    /**
     * @OA\Delete(
     *     path="/config/certifiers/delete/{id}",
     *     summary="Suppression d'un certifier",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du certifier",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Certifier supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Certifier deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Certifier non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Certifier not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Certifier utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete certifier: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteCertifier($id)
    {
        $certifier = Certifier::find($id);

        if (!$certifier) {
            return response()->json([
                'status' => 404,
                'message' => 'Certifier not found',
            ]);
        }

        try {
            $certifier->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Certifier deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete certifier: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the certifier',
            ]);
        }
    }
}
