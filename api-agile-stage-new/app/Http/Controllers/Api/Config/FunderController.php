<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Http\Resources\FunderCollection;
use App\Models\Funder;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class FunderController extends Controller
{

    /**
     * @OA\Get(
     *     path="/config/funders",
     *     summary="Liste des financeurs",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des financeurs",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=1),
     *                     @OA\Property(property="name", type="string", example="ProA")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getFunders()
    {
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => new FunderCollection(Funder::all()),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/funders",
     *     summary="Création d'un financeur",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="OPCO")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Financeur créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Funder created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=5),
     *                 @OA\Property(property="name", type="string", example="OPCO")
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
    public function createFunder(Request $request)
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

        $funder = new Funder();
        $funder->name = $request->input('name');
        $funder->save();

        return response()->json([
            'status' => 201,
            'message' => 'Funder created successfully',
            'content' => $funder,
        ]);
    }

    /**
     * @OA\Post(
     *     path="/config/funders/update/{id}",
     *     summary="Mise à jour d'un financeur",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du financeur",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="CPF")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Financeur mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Funder updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=1),
     *                 @OA\Property(property="name", type="string", example="CPF")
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
     *         description="Financeur non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Funder not found")
     *         )
     *     )
     * )
     */
    public function updateFunder(Request $request, $id)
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

        $funder = Funder::find($id);
        if (!$funder) {
            return response()->json([
                'status' => 404,
                'message' => 'Funder not found',
            ]);
        }

        $funder->update($request->only(['name']));

        return response()->json([
            'status' => 200,
            'message' => 'Funder updated successfully',
            'content' => $funder,
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/config/funders/delete/{id}",
     *     summary="Suppression d'un financeur",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du financeur",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Financeur supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Funder deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Financeur non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Funder not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Financeur utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete funder: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteFunder($id)
    {
        $funder = Funder::find($id);

        if (!$funder) {
            return response()->json([
                'status' => 404,
                'message' => 'Funder not found',
            ]);
        }

        try {
            $funder->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Funder deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete funder: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the funder',
            ]);
        }
    }
}
