<?php

namespace App\Http\Controllers\Api;

use App\Enums\ContentStatus;
use App\Http\Controllers\Controller;
use App\Http\Controllers\Transformation\TransformTextController;
use App\Http\Resources\FormationRessource;
use App\Models\Domain;
use App\Models\FieldType;
use App\Models\Formation;
use App\Models\FormationElement;
use App\Models\FormationField;
use App\Models\FormationSite;
use App\Models\Funder;
use App\Models\ProductSite;
use App\Models\PublicType;
use App\Models\Site;
use App\Models\SubDomain;
use Carbon\Carbon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;
use Symfony\Component\HttpFoundation\JsonResponse;

class FormationController extends Controller
{
    /**
     * @OA\Post(
     *     path="/formations/create",
     *     summary="Créer une formation",
     *     tags={"Formations"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Formation créé",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function create(Request $request): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon Duration",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'internal_code' => 'nullable|string',
            'is_custom' => 'required|boolean',
            'public_type' => 'required|array',
            'sites' => 'nullable|array',
            'accreditation_month_duration' => 'nullable|integer',
            'short_title' => 'nullable|string',
            'is_long_formation' => 'nullable|boolean',
            'domain' => 'required|string',
            'subdomain' => 'nullable|string',
            'type' => 'nullable|string',
            'link_object' => 'nullable|array',
            'level' => 'nullable|integer',
            'level_description' => 'nullable|string',
            'fields' => 'required|array',
            'multisites_constraints' => 'nullable|string',
        ],  $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $requestData = $validator->validate();
        $user = request()->user();

        // Creaye a new Formation
        $formation = new Formation();
        $domainId = 1;
        $subDomainId = 1;

        // Link domain 
        if (isset($requestData['domain'])) {
            $domainId = Domain::where("name", ucfirst($requestData['domain']))->first()->id;
            $formation->domain_id = $domainId;
        } else {
            $formation->domain_id = null;
        }

        // Link subdomain 
        if (isset($requestData['subdomain'])) {
            $subDomainId = SubDomain::where("name", ucfirst($requestData['subdomain']))->first()->id;
            $formation->sub_domain_id = $subDomainId;
        } else {
            $formation->sub_domain_id = null;
        }

        // Generate internal code with the link function
        // $internalCode = $this->generateInternalCode($requestData, $domainId, $subDomainId);
        // Assign all values, default status at en_cours 
        $formation->title = $requestData['title'];
        $formation->is_custom = $requestData['is_custom'];
        $formation->internal_code = $requestData['internal_code'];
        $formation->accreditation_month_duration = $requestData['accreditation_month_duration'] ?? null;
        $formation->accreditation_month_duration = $requestData['accreditation_month_duration'] ?? null;
        $formation->is_long_formation = $requestData['is_long_formation'] ?? false;
        $formation->short_title = $requestData['short_title'] ?? null;
        $formation->level = $requestData['level'] ?? null;
        $formation->level_description = $requestData['level_description'] ?? null;
        $formation->multisites_constraints = $requestData['multisites_constraints'] ?? null;
        $formation->status = ContentStatus::from('en_cours');
        $formation->created_at = Carbon::now('Europe/Paris');
        $formation->created_by = $user->id;


        // Assign the type of the link object
        $transformTextController = new TransformTextController();
        $type = $transformTextController->findTypeOf($requestData['type'], true, false);

        $formation->save();

        foreach ($requestData['public_type'] as $publicType) {
            $foundPublic = PublicType::find($publicType['id']);
            if ($foundPublic == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de public n\'existe pas'
                    ]
                );
            }
            $formation->publicTypes()->attach($publicType['id']);
        }

        if (isset($requestData['sites']) && count($requestData['sites']) > 0) {
            foreach ($requestData['sites'] as $site) {
                $site = Site::find($site['id']);
                if ($site == null) {
                    return response()->json(
                        [
                            'status' => 422,
                            'error' => 'Ce site n\'existe pas'
                        ]
                    );
                }

                $formation->sites()->attach($site->id, ['is_administrating_site' => false, 'is_training_site' => true]);
            }
        }

        // Create the link object
        $formationElement = new FormationElement();
        $formationElement->formation_id = $formation->id;
        $this->chooseFormationElement(strtoupper($type), $formationElement, $requestData['link_object']['id']);

        foreach ($requestData['fields'] as $field) {
            $formationField = new FormationField();
            $fieldType = FieldType::where('name', $field['name'])->first();
            $formationField->formation_id = $formation->id;
            if ($fieldType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de champ n\'existe pas' . $field['name']
                    ]
                );
            }
            $formationField->field_type_id = $fieldType->id;
            $formationField->content = null;

            if ($field['content'] !== null && $field['content'] !== "") {
                if (isset($field['content']) && !empty($field['content'])) {
                    $formationField->content = $field['content'];
                }
            }

            $formation->fields()->save($formationField);
        }

        $historyController = new HistorieController();
        $historyController->addEvent($formation->id, "formation", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre formation a bien été ajoutée',
                'content' => new FormationRessource($formation->getReturnFormation(), false),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/formations/update/{id}",
     *     summary="Modifier une formation",
     *     tags={"Formations"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Formation modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function update(Request $request, Formation $formation): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon Duration",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'internal_code' => 'nullable|string',
            'is_custom' => 'required|boolean',
            'public_type' => 'required|array',
            'sites' => 'nullable|array',
            'accreditation_month_duration' => 'nullable|integer',
            'short_title' => 'nullable|string',
            'domain' => 'required|string',
            'subdomain' => 'nullable|string',
            'type' => 'nullable|string',
            'is_long_formation' => 'nullable|boolean',
            'link_object' => 'nullable|array',
            'fields' => 'required|array',
            'level' => 'nullable|integer',
            'level_description' => 'nullable|string',
            'multisites_constraints' => 'nullable|string',

        ], $messages);

        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }

        $requestData = $validator->validate();
        $user = request()->user();

        // Update domain
        if (isset($requestData['domain'])) {
            $domain = Domain::where("name", ucfirst($requestData['domain']))->first();
            if ($domain) {
                $formation->domain_id = $domain->id;
            } else {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Le domaine spécifié est invalide.'
                    ]
                );
            }
        }

        // Update subdomain
        if (isset($requestData['subdomain'])) {
            $subDomain = SubDomain::where("name", ucfirst($requestData['subdomain']))->first();
            if ($subDomain) {
                $formation->sub_domain_id = $subDomain->id;
            } else {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Le sous-domaine spécifié est invalide.'
                    ]
                );
            }
        }

        // Update formation attributes
        $formation->title = $requestData['title'];
        $formation->is_custom = $requestData['is_custom'];
        $formation->internal_code = $requestData['internal_code'];
        $formation->accreditation_month_duration = $requestData['accreditation_month_duration'] ?? null;
        $formation->short_title = $requestData['short_title'] ?? null;
        $formation->level = $requestData['level'] ?? null;
        $formation->level_description = $requestData['level_description'] ?? null;
        $formation->is_long_formation = $requestData['is_long_formation'] ?? false;
        $formation->multisites_constraints = $requestData['multisites_constraints'] ?? null;
        $formation->updated_at = Carbon::now('Europe/Paris');
        $formation->updated_by = $user->id;
        $formation->save();

        // Update public types
        $formation->publicTypes()->detach();
        foreach ($requestData['public_type'] as $publicType) {
            $foundPublic = PublicType::find($publicType['id']);
            if ($foundPublic == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de public n\'existe pas'
                    ]
                );
            }
            $formation->publicTypes()->attach($publicType['id']);
        }

        // Update sites
        $formation->sites()->detach();
        if (isset($requestData['sites']) && count($requestData['sites']) > 0) {
            foreach ($requestData['sites'] as $site) {
                $site = Site::find($site['id']);
                if ($site == null) {
                    return response()->json(
                        [
                            'status' => 422,
                            'error' => 'Ce site n\'existe pas'
                        ]
                    );
                }
                $formation->sites()->attach($site->id, ['is_administrating_site' => false, 'is_training_site' => true]);
            }
        }

        // Update link object
        // if (isset($requestData['link_object'])) {
        //     $formationElement = $formation->formationElement;
        //     // dd($formationElement);
        //     if (!$formationElement) {
        //         $formationElement = new FormationElement();
        //         $formationElement->formation_id = $formation->id;
        //     }
        //     $transformTextController = new TransformTextController();
        //     $type = $transformTextController->findTypeOf($requestData['type'], true, false);
        //     $this->chooseFormationElement(strtoupper($type), $formationElement, $requestData['link_object']['id']);
        // }

        // Find existing field and update the content 
        $formationFields = $formation->justFields;

        // Iterate through the fields in the request
        foreach ($requestData['fields'] as $field) {
            // Find the field type
            $fieldType = FieldType::where('name', $field['name'])->first();
            // If the field type does not exist, return an error
            if ($fieldType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de champ n\'existe pas' . $field['name']
                    ]
                );
            }

            if (!isset($fieldType->id) && !empty($fieldType->id) && $fieldType->id == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Une erreur est survenue lors de la récupération du type de champ' . $field['name']
                    ]
                );
            }

            if (!isset($formation->id) && !empty($formation->id) && $formation->id == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Un champ dans la formation n\'existe pas'
                    ]
                );
            }

            // If the formation field exists, update its content else insert it
            DB::table("formation_fields")->updateOrInsert(
                [
                    'formation_id' => $formation->id,
                    'field_type_id' => $fieldType->id,
                ],
                [
                    'content' => $field['content'] ?? null,
                ]
            );
        }

        $historyController = new HistorieController();
        $historyController->addEvent($formation->id, "formation", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre formation a bien été mise à jour',
                'content' => new FormationRessource($formation->getReturnFormation(), true),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/formations/status/{type}",
     *     summary="Modifier le statut d'une formation",
     *     tags={"Formations"},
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
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function changeStatus(Formation $formation, $type): JsonResponse
    {
        $user = request()->user();

        $formation->status = ContentStatus::from($type);
        $formation->updated_at = Carbon::now('Europe/Paris');
        $formation->updated_by = $user->id;
        if ($type == 'archive') {
            $formation->archived_at = Carbon::now('Europe/Paris');
            $formation->archived_by = $user->id;
        }
        $formation->save();

        $historyController = new HistorieController();
        $historyController->addEvent($formation->id, "formation", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Cette formation a bien été mis à jour',
            ]
        );
    }

    /**
     * @OA\Post(
     *     path="/formations/duplicate/{id}",
     *     summary="Dupliquer une formation",
     *     tags={"Formations"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent( @OA\Property( property="title", type="string"))
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Formation dupliquée",
     *         @OA\JsonContent(ref="#/components/schemas/Formation")
     *     )
     * )
     */
    public function duplicate(Request $request, Formation $formation): JsonResponse
    {
        $messages = [
            'size' => 'Un élémennt ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'id' => 'nullable|int',
            'type' => 'nullable|string',


        ], $messages);

        $requestData = $validator->validated();


        if ($validator->fails()) {
            return response()->json(
                [
                    'status' => 422,
                    'error' => $validator->errors()->first()
                ]
            );
        }
        $user = request()->user();


        // Find if a product exist already, and send an error if its the case
        $findProduct = Formation::where('title', $requestData['title']);

        if ($findProduct->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Une formation avec le même titre existe déjà'
                ]
            );
        }


        // Duplicate the formation
        $newFormation = $formation->replicate();
        $newFormation->title = $requestData['title'];
        $newFormation->internal_code = null; // Reset internal code for the new formation
        $newFormation->status = ContentStatus::from('en_cours');
        $newFormation->created_at = Carbon::now('Europe/Paris');
        $newFormation->created_by = $user->id;
        $newFormation->updated_at = null;
        $newFormation->updated_by = null;
        $newFormation->archived_at = null;
        $newFormation->archived_by = null;
        $newFormation->save();

        // Duplicate public types
        foreach ($formation->publicTypes as $publicType) {
            $newFormation->publicTypes()->attach($publicType->id);
        }

        // Duplicate sites
        foreach ($formation->sites as $site) {
            $newFormation->sites()->attach($site->id, [
                'is_administrating_site' => $site->pivot->is_administrating_site,
                'is_training_site' => $site->pivot->is_training_site,
            ]);
        }

        // Duplicate fields
        foreach ($formation->fields as $field) {
            $newField = $field->replicate(['id', 'name', 'displayed_title', 'max_length', 'is_active', 'tooltip', 'is_configurable', 'default_content', 'input_type']);
            $newField->formation_id = $newFormation->id;
            $newField->save();
        }

        if (isset($requestData['id']) && isset($requestData['type'])) {
            $elementId = $requestData['id'];
            $type = $requestData['type'];
            $productElement = new FormationElement();
            $productElement->formation_id = $newFormation->id;
            $this->chooseFormationElement(strtoupper($type), $productElement, $elementId);
        } else {
            $element = $formation->element;
            $productElementCopy = $element->replicate();
            $productElementCopy->formation_id = $newFormation->id;
            $productElementCopy->save();
        }



        // Add a history event for the duplication
        $historyController = new HistorieController();
        $historyController->addEvent($newFormation->id, "formation", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'La formation a bien été dupliquée',
                'content' => new FormationRessource($newFormation->getReturnFormation(), false),
            ]
        );
    }

    public function chooseFormationElement(string $type, FormationElement $formationElement, int $id)
    {
        switch (strtoupper($type)) {
            case 'MODULE':
                $formationElement->module_id = $id;
                $formationElement->certification_id = null;
                $formationElement->block_id = null;
                $formationElement->skill_id = null;
                break;

            case 'CERTIFICATION':
                $formationElement->certification_id = $id;
                $formationElement->module_id = null;
                $formationElement->block_id = null;
                $formationElement->skill_id = null;
                break;

            case 'BLOCK':
                $formationElement->block_id = $id;
                $formationElement->module_id = null;
                $formationElement->certification_id = null;
                $formationElement->skill_id = null;
                break;

            case 'SKILL':
                $formationElement->skill_id = $id;
                $formationElement->module_id = null;
                $formationElement->certification_id = null;
                $formationElement->block_id = null;
                break;

            default:
                break;
        }

        $formationElement->type = $type;
        $formationElement->save();
    }
}
