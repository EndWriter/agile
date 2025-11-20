<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ContentOrigin;
use App\Enums\ContentStatus;
use App\Enums\ProductStatus;
use App\Http\Resources\BlockCollection;
use App\Http\Resources\BlockRessource;
use App\Models\Block;
use App\Models\Certifier;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Symfony\Component\HttpFoundation\JsonResponse;
use Validator;

class BlockController extends Controller
{

    /**
     * @OA\Post(
     *     path="/blocks/create",
     *     summary="Créer un bloc",
     *     tags={"Blocks"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Bloc créé",
     *         @OA\JsonContent(ref="#/components/schemas/Block")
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
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_end_date' => 'nullable|date',
            'external_creation_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            'competences' => 'nullable|array',
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };
        $requestData = $validator->validate();
        $user = request()->user();

        $block = new Block();
        $block->title = $requestData['title'];
        $block->origin = ContentOrigin::from("Local");
        // $block->specific_code = $requestData['specific_code'];

        if (isset($requestData['internal_code'])) {
            if (count(Block::where("internal_code", $requestData['internal_code'])->get()) > 0) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Cette valeur de code interne existe déjà'
                    ]
                );
            }
            $block->internal_code = $requestData['internal_code'];
        } else $block->internal_code = null;

        $block->status = ProductStatus::from("brouillon");

        if (isset($requestData['external_url']))
            $block->external_url = $requestData['external_url'];
        else $block->external_url = null;

        if (isset($requestData['external_creation_date']))
            $block->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $block->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $block->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $block->external_end_date = null;

        if (isset($requestData['external_code']))
            $block->external_code = $requestData['external_code'];
        else $block->external_code = null;

        $certifier = new Certifier();

        if (isset($requestData['certifier'])) {
            $certifier = Certifier::where('name', '=', $requestData['certifier'])->first();
            $block->certifier_id = $certifier->id ?? null;
        }
        $block->created_at = Carbon::now('Europe/Paris');
        $block->created_by = $user->id;
        $block->save();

        foreach ($requestData['competences'] as $index => $skill)
            if (isset($requestData['competences'])) {
                $block->skills()->attach($skill["id"], ['order' => isset($skill['order']) && $skill["order"] !== null ? $skill['order'] : 0]);
            }

        $block->save();
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($block->id, "block", $user);


        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre bloc a bien été ajouté',
                'content' => new BlockRessource($block->getReturnBlock(), true),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/blocks/update/{id}",
     *     summary="Modifier un bloc",
     *     tags={"Blocks"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Block", required={"status"})
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Bloc modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    public function update(Block $block, Request $request)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_end_date' => 'nullable|date',
            'external_creation_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            'status' => [Rule::enum(ContentStatus::class)],
            'competences' => 'nullable|array',
        ],  $messages);
        $user = request()->user();

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        };
        $requestData = $validator->validate();

        $block->title = $requestData['title'];
        $block->origin = ContentOrigin::from("Local");
        // if(isset($requestData['internal_code']))
        // { if (count(Block::where("internal_code", $requestData['internal_code'])->get()) > 0) {
        //     return response()->json(
        //         [
        //            'status' => 422, 
        //             'error' => 'Cette valeur de code interne existe déjà'
        //             ]
        //         );
        //     }
        $block->internal_code = $requestData['internal_code'];
        //} else $block->internal_code = null;

        $block->status = ContentStatus::from($requestData['status']);

        if (isset($requestData['external_url']))
            $block->external_url = $requestData['external_url'];
        else $block->external_url = null;

        if (isset($requestData['external_creation_date']))
            $block->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $block->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $block->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $block->external_end_date = null;

        if (isset($requestData['external_code']))
            $block->external_code = $requestData['external_code'];
        else $block->external_code = null;


        if (isset($requestData['certifier'])) {
            $certifier = Certifier::where('name', $requestData['certifier'])->first();
            if ($certifier !== null) {
                $block->certifier_id = $certifier->id;
            } else {
                $block->certifier_id = null;
            }
        } else {
            $block->certifier_id = null;
        }
        $block->updated_at = Carbon::now('Europe/Paris');
        $block->updated_by = $user->id;
        if ($requestData['status'] == 'archive') {
            $block->archived_at = Carbon::now('Europe/Paris');
            $block->archived_by = $user->id;
        }
        $block->save();

        if (isset($requestData['competences'])) {
            $skillsWithOrder = [];
            foreach ($requestData['competences'] as $skill) {
                $skillsWithOrder[$skill['id']] = ['order' => $skill['order']];
            }
            $block->skills()->sync($skillsWithOrder);
        }

        $block->save();

        $historyController = new HistorieController();
        $historyController->addEvent($block->id, "block", $user);


        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre block a bien été ajoutée',
                'content' => new BlockRessource($block->getReturnBlock(), true),
            ]
        );
    }



    /**
     * @OA\Get(
     *     path="/blocks/status/{type}",
     *     summary="Modifier le statut d'un bloc",
     *     tags={"Blocks"},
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
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    public function changeStatus(Block $block, $type): JsonResponse
    {
        $user = request()->user();
        $block->status = ProductStatus::from($type);
        $block->updated_at = Carbon::now('Europe/Paris');

        $block->updated_by = $user->id;
        if ($type == 'archive') {
            $block->archived_at = Carbon::now('Europe/Paris');
            $block->archived_by = $user->id;
        }
        $block->save();

        $historyController = new HistorieController();
        $historyController->addEvent($block->id, "block", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Ce bloc a bien été mis à jour',
                'content' => new BlockRessource($block->getReturnBlock(), true),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/blocks/duplicate/{id}",
     *     summary="Dupliquer un bloc",
     *     tags={"Blocks"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Bloc dupliqué",
     *         @OA\JsonContent(ref="#/components/schemas/Block")
     *     )
     * )
     */
    public function duplicate(Request $request, Block $block): JsonResponse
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

        $findBlock = Block::where('title', $requestData['title']);

        if ($findBlock->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Un bloc avec le même titre existe déjà'
                ]
            );
        }

        $newBlock = $block->replicate();

        $newBlock->title = $requestData['title'];
        $newBlock->internal_code = substr(str_shuffle('ABCDEFGHJKMNPQRTUVWXYZ2346789'), 0, 5);
        $newBlock->status = ContentStatus::from("en_cours");

        $newBlock->save();
        $linkedModules = $block->skills;

        $modulesWithOrder = [];

        foreach ($linkedModules as $index => $moduleId) {
            $modulesWithOrder[$index + 1] = ['order' => $index];
        }

        $newBlock->skills()->sync($modulesWithOrder);
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($newBlock->id, "block", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre bloc a bien été dupliqué',
                'content' => new BlockRessource($newBlock->getReturnBlock(), true),
            ]
        );
    }
}
