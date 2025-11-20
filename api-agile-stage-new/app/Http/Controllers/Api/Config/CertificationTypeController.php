<?php

namespace App\Http\Controllers\Api\Config;

use App\Http\Controllers\Controller;
use App\Models\CertificationType;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CertificationTypeController extends Controller
{

    /**
     * @OA\Get(
     *     path="/config/certification_types",
     *     summary="Liste des types de certification",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des types de certification",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=2),
     *                     @OA\Property(property="name", type="string", example="Titre Pro : Titre Professionnel"),
     *                     @OA\Property(property="code", type="string", example="TP")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getCertificationTypes()
    {
        $certificationTypes = CertificationType::all();


        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'content' => $certificationTypes
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/config/certification_types",
     *     summary="Création d'un type de certification",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="Certification CQP"),
     *             @OA\Property(property="code", type="string", example="CQP")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Type de certification créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="CertificationType created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="name", type="string", example="Certification CQP"),
     *                 @OA\Property(property="code", type="string", example="CQP")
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
    public function createCertificationType(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'code' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $certificationType = new CertificationType();
        $certificationType->name = $request->input('name');
        $certificationType->code = $request->input('code');
        $certificationType->save();

        return response()->json([
            'status' => 201,
            'message' => 'CertificationType created successfully',
            'content' => $certificationType,
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/certification_types/{id}",
     *     summary="Mise à jour d'un type de certification",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du type de certification",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="name", type="string", example="RNCP : Répertoire National des Certifications Professionnelles"),
     *             @OA\Property(property="code", type="string", example="RNCP")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Type de certification mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="CertificationType updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=2),
     *                 @OA\Property(property="name", type="string", example="RNCP : Répertoire National des Certifications Professionnelles"),
     *                 @OA\Property(property="code", type="string", example="RNCP")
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
     *         description="Type de certification non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="CertificationType not found")
     *         )
     *     )
     * )
     */
    // Update a certification type
    public function updateCertificationType(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'code' => 'required|string|max:50',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $certificationType = CertificationType::find($id);
        if (!$certificationType) {
            return response()->json([
                'status' => 404,
                'message' => 'CertificationType not found',
            ]);
        }

        $requestData = $validator->validate();

        $certificationType->name = $requestData['name'];
        $certificationType->code = $requestData['code'];

        $certificationType->save();

        return response()->json([
            'status' => 200,
            'message' => 'CertificationType updated successfully',
            'content' => $certificationType,
        ]);
    }


    /**
     * @OA\Delete(
     *     path="/config/certification_types/delete/{id}",
     *     summary="Suppression d'un certification_type",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du certification_type",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="CertificationType supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="CertificationType deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="CertificationType non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="CertificationType not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - CertificationType utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete certification_type: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteCertificationType($id)
    {
        $certification_type = CertificationType::find($id);

        if (!$certification_type) {
            return response()->json([
                'status' => 404,
                'message' => 'CertificationType not found',
            ]);
        }

        try {
            $certification_type->delete();

            return response()->json([
                'status' => 200,
                'message' => 'CertificationType deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete certification_type: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the certification_type',
            ]);
        }
    }
}
