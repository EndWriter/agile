<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ContentOrigin;
use App\Enums\ContentStatus;
use App\Enums\ProductStatus;
use App\Http\Resources\SkillCollection;
use App\Http\Resources\SkillRessource;
use App\Models\Certifier;
use App\Models\Module;
use App\Models\Skill;
use App\Models\SkillModule;
use Carbon\Carbon;
use Illuminate\Contracts\Database\Query\Builder;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Validator;


class SkillController extends Controller
{


    /**
     * @OA\Post(
     *     path="/skills/create",
     *     summary="Créer une compétence",
     *     tags={"Compétences"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Compétence créé",
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    public function create(Request $request)
    {
        $messages = [
            'size' => 'Un élément ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'origin' => [Rule::enum(ContentOrigin::class)],
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_creation_date' => 'nullable|date',
            'external_end_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            'modules' => 'nullable|array',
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

        $skill = new Skill();
        $skill->title = $requestData['title'];
        $skill->origin = ContentOrigin::from($requestData['origin']);
        // if (count(Skill::where("internal_code", $requestData['internal_code'])->get()) > 0) {
        //     return response()->json(
        //         [
        //             'status' => 422,
        //             'error' => 'Cette valeur de code interne existe déjà'
        //         ]
        //     );
        // }
        $skill->internal_code = $requestData['internal_code'];
        $skill->status = ProductStatus::from("brouillon");

        if (isset($requestData['external_url']))
            $skill->external_url = $requestData['external_url'];
        else $skill->external_url = null;

        if (isset($requestData['external_creation_date']))
            $skill->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $skill->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $skill->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $skill->external_end_date = null;

        if (isset($requestData['external_code']))
            $skill->external_code = $requestData['external_code'];
        else $skill->external_code = null;

        if (isset($requestData['certifier'])) {

            $certifier = Certifier::where('name', '=', $requestData['certifier'])->first();
            $skill->certifier_id = $certifier->id ?? null;
        }
        $skill->created_at = Carbon::now('Europe/Paris');
        $skill->created_by = $user->id;
        $skill->save();
        foreach ($requestData['modules'] as $index => $module)
            if (isset($requestData['modules'])) {
                $skill->modules()->attach($module["id"], ['order' => isset($module['order']) && $module["order"] !== null ? $module['order'] : 0]);
            }

        $skill->save();

        $historyController = new HistorieController();
        $historyController->addEvent($skill->id, "skill", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre compétence a bien été ajoutée',
                'content' => new SkillRessource($skill->getReturnSkill()),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/skills/update/{id}",
     *     summary="Modifier une compétence",
     *     tags={"Compétences"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Compétence modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    public function update(Request $request, Skill $skill)
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'origin' => [Rule::enum(ContentOrigin::class)],
            'internal_code' => 'nullable|string|max:255',
            'external_url' => 'nullable|url',
            'external_creation_date' => 'nullable|date',
            'external_end_date' => 'nullable|date',
            'external_code' => 'nullable|string|max:255',
            'certifier' => 'nullable|string',
            'status' => [Rule::enum(ContentStatus::class)],
            'modules' => 'nullable|array',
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

        $skill->title = $requestData['title'];
        $skill->origin = ContentOrigin::from($requestData['origin']);
        // if (count(Skill::where("internal_code", $requestData['internal_code'])->get()) > 0) {
        //     return response()->json(
        //         [
        //            'status' => 422, 
        //             'error' => 'Cette valeur de code interne existe déjà'
        //             ]
        //         );
        // }
        $skill->internal_code = $requestData['internal_code'];
        $skill->status = ContentStatus::from($requestData['status']);

        if (isset($requestData['external_url']))
            $skill->external_url = $requestData['external_url'];
        else $skill->external_url = null;

        if (isset($requestData['external_creation_date']))
            $skill->external_creation_date = Carbon::createFromFormat('Y-m-d', $requestData['external_creation_date']);
        else $skill->external_creation_date = null;

        if (isset($requestData['external_end_date']))
            $skill->external_end_date = Carbon::createFromFormat('Y-m-d', $requestData['external_end_date']);
        else $skill->external_end_date = null;

        if (isset($requestData['external_code']))
            $skill->external_code = $requestData['external_code'];
        else $skill->external_code = null;


        if (isset($requestData['certifier'])) {
            $certifier = Certifier::where('name', $requestData['certifier'])->first();
            if ($certifier !== null) {
                $skill->certifier_id = $certifier->id;
            } else {
                $skill->certifier_id = null;
            }
        } else {
            $skill->certifier_id = null;
        }
        $skill->updated_at = Carbon::now('Europe/Paris');
        $skill->updated_by = $user->id;
        if ($requestData['status'] == 'archive') {
            $skill->archived_at = Carbon::now('Europe/Paris');
            $skill->archived_by = $user->id;
        }

        $skill->save();

        if (isset($requestData['modules'])) {
            $modulesWithOrder = [];
            foreach ($requestData['modules'] as $module) {
                $modulesWithOrder[$module['id']] = ['order' => $module['order']];
            }
            $skill->modules()->sync($modulesWithOrder);
        }
        $skill->save();
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($skill->id, "skill", $user);


        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre compétence a bien été ajoutée',
                'content' => new SkillRessource($skill->getReturnSkill(), true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/skills/status/{type}",
     *     summary="Modifier le statut d'une compétence",
     *     tags={"Compétences"},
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
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    public function changeStatus(Skill $skill, $type): JsonResponse
    {
        $user = request()->user();

        $skill->status = ProductStatus::from($type);
        $skill->updated_at = Carbon::now('Europe/Paris');
        $skill->updated_by = $user->id;
        if ($type == 'archive') {
            $skill->archived_at = Carbon::now('Europe/Paris');
            $skill->archived_by = $user->id;
        }
        $skill->save();
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($skill->id, "skill", $user);


        return response()->json(
            [
                'status' => 200,
                'message' => 'Cette compétence a bien été mis à jour',
                'content' => new SkillRessource($skill->getReturnSkill(), true),
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/skills/duplicate/{id}",
     *     summary="Dupliquer une compétence",
     *     tags={"Compétences"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Compétence dupliquée",
     *         @OA\JsonContent(ref="#/components/schemas/Skill")
     *     )
     * )
     */
    public function duplicate(Request $request, Skill $skill): JsonResponse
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

        $findSkill = Skill::where('title', $requestData['title']);

        if ($findSkill->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Une compétence avec le même titre existe déjà'
                ]
            );
        }

        $newSkill = $skill->replicate();

        $newSkill->title = $requestData['title'];
        $newSkill->internal_code = substr(str_shuffle('abcdefghjkmnpqrstuvwxyzABCDEFGHJKMNPQRTUVWXYZ2346789'), 0, 5);
        $newSkill->status = ContentStatus::from("en_cours");
        $linkedModules = $skill->modules;

        $newSkill->save();

        $modulesWithOrder = [];

        foreach ($linkedModules as $index => $moduleId) {
            $modulesWithOrder[$index + 1] = ['order' => $index];
        }

        $newSkill->modules()->sync($modulesWithOrder);
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($newSkill->id, "skill", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre compétence a bien été dupliquée',
                'content' => new SkillRessource($newSkill->getReturnSkill(), true),
            ]
        );
    }
}
