<?php

namespace App\Http\Controllers\Api\Config;


use App\Http\Controllers\Controller;
use App\Models\Contact;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ContactController extends Controller
{

    /**
     * @OA\Get(
     *     path="/config/contacts",
     *     summary="Liste des mails de contact",
     *     tags={"Config"},
     *     @OA\Response(
     *         response=200,
     *         description="Liste des contacts",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="request validated"),
     *             @OA\Property(
     *                 property="content",
     *                 type="array",
     *                 @OA\Items(
     *                     @OA\Property(property="id", type="integer", example=3),
     *                     @OA\Property(property="mail", type="string", example="example@test.fr")
     *                 )
     *             )
     *         )
     *     )
     * )
     */

    public function getContacts()
    {
        $certifiers = Contact::all();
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
     *     path="/config/contacts/create",
     *     summary="Création d'un contact",
     *     tags={"Config"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="mail", type="string", example="example@test.fr")
     *         )
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Contact créé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=201),
     *             @OA\Property(property="message", type="string", example="Contact created successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=4),
     *                 @OA\Property(property="mail", type="string", example="example@test.fr")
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
    public function createContact(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'mail' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $contact = new Contact();
        $contact->mail = $request->input('mail');
        $contact->save();

        return response()->json([
            'status' => 201,
            'message' => 'Contact created successfully',
            'content' => $contact,
        ]);
    }

    /**
     * @OA\POST(
     *     path="/config/contacts/update/{id}",
     *     summary="Mise à jour d'un contact",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du contact",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(
     *             @OA\Property(property="mail", type="string", example="example@test.fr")
     *         )
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Contact mis à jour",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Contact updated successfully"),
     *             @OA\Property(
     *                 property="content",
     *                 type="object",
     *                 @OA\Property(property="id", type="integer", example=3),
     *                 @OA\Property(property="mail", type="string", example="example@test.fr")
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
     *         description="Contact non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Contact not found")
     *         )
     *     )
     * )
     */
    // Update a contact
    public function updateContact(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'mail' => 'required|string|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => 400,
                'message' => 'Validation failed',
                'errors' => $validator->errors(),
            ]);
        }

        $contact = Contact::find($id);
        if (!$contact) {
            return response()->json([
                'status' => 404,
                'message' => 'Contact not found',
            ]);
        }

        $contact->update($request->only(['mail']));

        return response()->json([
            'status' => 200,
            'message' => 'Contact updated successfully',
            'content' => $contact,
        ]);
    }

    /**
     * @OA\Delete(
     *     path="/config/contacts/delete/{id}",
     *     summary="Suppression d'un contact",
     *     tags={"Config"},
     *     @OA\Parameter(
     *         name="id",
     *         in="path",
     *         required=true,
     *         description="ID du contact",
     *         @OA\Schema(type="integer")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Contact supprimé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=200),
     *             @OA\Property(property="message", type="string", example="Contact deleted successfully")
     *         )
     *     ),
     *     @OA\Response(
     *         response=404,
     *         description="Contact non trouvé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=404),
     *             @OA\Property(property="message", type="string", example="Contact not found")
     *         )
     *     ),
     *     @OA\Response(
     *         response=409,
     *         description="Conflit - Contact utilisé",
     *         @OA\JsonContent(
     *             @OA\Property(property="status", type="integer", example=409),
     *             @OA\Property(property="message", type="string", example="Cannot delete contact: it is being used")
     *         )
     *     )
     * )
     */
    public function deleteContact($id)
    {
        $contact = Contact::find($id);

        if (!$contact) {
            return response()->json([
                'status' => 404,
                'message' => 'Contact not found',
            ]);
        }

        try {
            $contact->delete();

            return response()->json([
                'status' => 200,
                'message' => 'Contact deleted successfully',
            ]);
        } catch (\Exception $e) {
            // Gestion des erreurs de contrainte de clé étrangère
            if (str_contains($e->getMessage(), 'foreign key constraint')) {
                return response()->json([
                    'status' => 409,
                    'message' => 'Cannot delete contact: it is being used',
                ]);
            }

            return response()->json([
                'status' => 500,
                'message' => 'An error occurred while deleting the contact',
            ]);
        }
    }
}
