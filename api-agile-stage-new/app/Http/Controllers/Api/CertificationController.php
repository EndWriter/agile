<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ContentOrigin;
use App\Enums\ContentStatus;
use App\Enums\ProductStatus;
use App\Enums\PublicType;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\CertificationRessource;
use App\Models\Certification;
use App\Models\CertificationType;
use App\Models\Certifier;
use Carbon\Carbon;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Validator;



class CertificationController extends Controller
{
    /**
     * @OA\Post(
     *     path="/certifications/create",
     *     summary="Créer une certification",
     *     tags={"Certifications"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Certification créé",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    public function create(Request $request)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];

        $validator = Validator::make($request->all(),  [
            'title' => 'required|string',
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_end_date' => 'nullable|date',
            'external_creation_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            // 'public_type' => [Rule::enum(PublicType::class)],
            'type' => 'nullable|string',
            'level' => 'nullable|integer',
            'blocs' => 'nullable|array',
            'idUser' => 'required|integer'
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };

        $user = request()->user();

        $requestData = $validator->validate();
        $certification = new Certification();
        $certification->title = $requestData['title'];
        $certification->origin = ContentOrigin::from("Local");
        // $certification->specific_code = $requestData['specific_code'];

        if (isset($requestData['internal_code'])) {
            if (count(Certification::where("internal_code", $requestData['internal_code'])->get()) > 0) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Cette valeur de code interne existe déjà'
                    ]
                );
            }
            $certification->internal_code = $requestData['internal_code'];
        } else $certification->internal_code = null;

        $certification->status = ProductStatus::from("brouillon");

        if (isset($requestData['external_url']))
            $certification->external_url = $requestData['external_url'];
        else $certification->external_url = null;

        if (isset($requestData['external_creation_date']))
            $certification->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $certification->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $certification->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $certification->external_end_date = null;

        if (isset($requestData['external_code']))
            $certification->external_code = $requestData['external_code'];
        else $certification->external_code = null;

        // if (isset($requestData['level']) && (($requestData['level'] <= 8 && $requestData['level'] >= 3) || $requestData['level'] == 0))
        $certification->level = $requestData['level'];
        // else $certification->level = 0;


        // $certification->public_type = PublicType::from($requestData['public_type']);
        // if (isset($requestData['type'])) {
        //     $certification->certification_type_id = CertificationType::where('name', $requestData['type'])->first()->id;
        // }
        if (isset($requestData['certifier'])) {

            $certifier = Certifier::where('name', '=', $requestData['certifier'])->first();
            $certification->certifier_id = $certifier->id ?? null;
        }
        $certification->created_at = Carbon::now('Europe/Paris');
        $certification->created_by = $user->id;
        $certification->save();

        if (isset($requestData['blocs'])) {
            foreach ($requestData['blocs'] as $index => $block)
                $certification->blocks()->attach($block["id"], ['order' => isset($block['order']) && $block["order"] !== null ? $block['order'] : 0]);
        }
        // if (isset($requestData['certifications'])) {
        //     $certification->certifications()->sync($requestData['certifications']);
        // }

        $certification->save();

        $historyController = new HistorieController();
        $historyController->addEvent($certification->id, "certification", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre certification a bien été ajoutée',
                'content' => new CertificationRessource($certification->getReturnCertification(), true),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/certifications/update/{id}",
     *     summary="Modifier une certification",
     *     tags={"Certifications"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Certification modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    public function update(Certification $certification, Request $request)
    {
        $messages = [
            'size' => 'Un élémennt ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];

        $validator = Validator::make($request->all(),  [
            'title' => 'required|string',
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_end_date' => 'nullable|date',
            'external_creation_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            // 'public_type' => [Rule::enum(PublicType::class)],
            'type' => 'nullable|string',
            'status' => [Rule::enum(ContentStatus::class)],
            'level' => 'nullable|integer',
            'blocs' => 'nullable|array',
            'idUser' => 'required|integer'
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };

        $user = request()->user();

        $requestData = $validator->validate();

        $certification->title = $requestData['title'];
        $certification->origin = ContentOrigin::from("Local");
        // $certification->specific_code = $requestData['specific_code'];
        if (isset($requestData['internal_code'])) {
            // if (count(Certification::where("internal_code", $requestData['internal_code'])->get()) > 0) {
            //     return response()->json(
            //         [
            //            'status' => 422, 
            //             'error' => 'Cette valeur de code interne existe déjà'
            //             ]
            //         );
            //     }
            $certification->internal_code = $requestData['internal_code'];
        } else $certification->internal_code = null;

        $certification->status = ProductStatus::from($requestData['status']);

        if (isset($requestData['external_url']))
            $certification->external_url = $requestData['external_url'];
        else $certification->external_url = null;

        if (isset($requestData['external_creation_date']))
            $certification->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $certification->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $certification->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $certification->external_end_date = null;

        if (isset($requestData['external_code']))
            $certification->external_code = $requestData['external_code'];
        else $certification->external_code = null;

        // if (isset($requestData['level']) && (($requestData['level'] <= 8 && $requestData['level'] >= 3) || $requestData['level'] == 0))
        $certification->level = $requestData['level'];
        // else $certification->level = 0;

        // $certification->public_type = PublicType::from($requestData['public_type']);

        if (isset($requestData['type'])) {
            $certification->certification_type_id = CertificationType::where('name', $requestData['type'])->first()->id;
        }

        if (isset($requestData['certifier'])) {
            $certifier = Certifier::where('name', $requestData['certifier'])->first();
            if ($certifier !== null) {
                $certification->certifier_id = $certifier->id;
            } else {
                $certification->certifier_id = null;
            }
        } else {
            $certification->certifier_id = null;
        }

        $certification->updated_at = Carbon::now('Europe/Paris');
        $certification->updated_by = $user->id;
        if ($requestData['status'] == 'archive') {
            $certification->archived_at = Carbon::now('Europe/Paris');
            $certification->archived_by = $user->id;
        }
        $certification->save();

        if (isset($requestData['blocs'])) {
            $blocksWithOrder = [];
            foreach ($requestData['blocs'] as $block) {
                $blocksWithOrder[$block['id']] = ['order' => $block['order']];
            }
            $certification->blocks()->sync($blocksWithOrder);
        }

        $certification->save();

        $historyController = new HistorieController();
        $historyController->addEvent($certification->id, "certification", $user);


        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre certification a bien été ajoutée',
                'content' => new CertificationRessource($certification->getReturnCertification(), true),
            ]
        );
    }



    /**
     * @OA\Get(
     *     path="/certifications/status/{type}",
     *     summary="Modifier le statut d'une certification",
     *     tags={"Certifications"},
     *     @OA\Parameter(
     *         name="type", in="query", description="Nouveau status", required=true,
     *          @OA\Schema(
     *             type="string"
     *         )
     *      ),
     *     
     *     @OA\Response(
     *         response=200,
     *         description="Status modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    public function changeStatus(Certification $certification, $type): JsonResponse
    {
        $user = request()->user();

        $certification->status = ProductStatus::from($type);
        $certification->updated_at = Carbon::now('Europe/Paris');
        $certification->updated_by = $user->id;
        if ($type == 'archive') {
            $certification->archived_at = Carbon::now('Europe/Paris');
            $certification->archived_by = $user->id;
        }
        $certification->save();

        $historyController = new HistorieController();
        $historyController->addEvent($certification->id, "certification", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Cette certification a bien été mis à jour',
                'content' => new CertificationRessource($certification->getReturnCertification(), true),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/certifications/duplicate/{id}",
     *     summary="Dupliquer une certification",
     *     tags={"Certifications"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Certification dupliquée",
     *         @OA\JsonContent(ref="#/components/schemas/Certification")
     *     )
     * )
     */
    public function duplicate(Request $request, Certification $certification): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
        ], $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }

        $requestData = $validator->validated();

        $findCertification = Certification::where('title', $requestData['title']);

        if ($findCertification->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Une certification avec le même titre existe déjà'
                ]
            );
        }

        $newCertification = $certification->replicate();

        $newCertification->title = $requestData['title'];
        $newCertification->internal_code = substr(str_shuffle('ABCDEFGHJKMNPQRTUVWXYZ2346789'), 0, 5);
        $newCertification->status = ContentStatus::from("en_cours");
        $newCertification->save();
        $linkedBlocks = $certification->blocks;

        foreach ($linkedBlocks as $index => $blockId) {
            $newCertification->blocks()->save($blockId, ['order' => $index]);
        }

        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($newCertification->id, "certification", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre certification a bien été dupliquée',
                'content' => new CertificationRessource($newCertification->getReturnCertification(), true),
            ]
        );
    }
}
