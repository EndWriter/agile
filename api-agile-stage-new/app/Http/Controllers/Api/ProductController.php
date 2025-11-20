<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;


use App\Enums\ProductStatus;
use App\Http\Controllers\Transformation\TransformTextController;
use App\Http\Resources\ProductCollection;
use App\Http\Resources\ProductExportRessource;
use App\Http\Resources\ProductRessource;
use App\Models\AccessLevel;
use App\Models\CertificationType;
use App\Models\CommercialChapter;
use App\Models\Domain;
use App\Models\Export;
use App\Models\FieldType;
use App\Models\Formation;
use App\Models\Funder;
use App\Models\Product;
use App\Models\FormationElement;
use App\Models\Partner;
use App\Models\PriceType;
use App\Models\ProductField;
use App\Models\ProductFunders;
use App\Models\ProductPrice;
use App\Models\ProductSite;
use App\Models\PublicType;
use App\Models\Site;
use App\Models\Skill;
use App\Models\SubDomain;
use App\Models\TeachingModalitie;
use Carbon\Carbon;
use DB;
use Illuminate\Contracts\Database\Eloquent\Builder;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Log;
use Mockery\Undefined;
use Response;
use Spatie\QueryBuilder\AllowedFilter;
use Spatie\QueryBuilder\AllowedSort;
use Spatie\QueryBuilder\Filters\Filter;
use Spatie\QueryBuilder\QueryBuilder;
use Symfony\Component\HttpFoundation\JsonResponse;
use Validator;








class ProductController extends Controller
{


    public function chooseFormationElement(string $type, FormationElement $productElement, int $id)
    {

        switch ($type) {
            case 'MODULE':
                $productElement->module_id = $id;
                $productElement->certification_id = null;
                $productElement->block_id = null;
                $productElement->skill_id = null;
                break;

            case 'CERTIFICATION':
                $productElement->certification_id = $id;
                $productElement->module_id = null;
                $productElement->block_id = null;
                $productElement->skill_id = null;
                break;

            case 'BLOCK':
                $productElement->block_id = $id;
                $productElement->module_id = null;
                $productElement->certification_id = null;
                $productElement->skill_id = null;
                break;

            case 'SKILL':
                $productElement->skill_id = $id;
                $productElement->module_id = null;
                $productElement->certification_id = null;
                $productElement->block_id = null;
                break;

            default:
                break;
        }

        $productElement->type = $type;
        $productElement->save();
    }

    /**
     * @OA\Post(
     *     path="/products/create",
     *     summary="Créer un produit",
     *     tags={"Products"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Product")
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Produit créé",
     *         @OA\JsonContent(ref="#/components/schemas/Product")
     *     )
     * )
     */

    public function create(Request $request): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon :type",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'public_type' => 'nullable|string',
            'short_title' => 'nullable|string',
            'admin_site' => 'nullable|string',
            'custom_offer' => 'nullable|boolean',
            'funders' => 'nullable|array',
            'price_type' => 'nullable|string',
            'selling_price' => 'nullable|decimal:0,2',
            'margin' => 'nullable|decimal:0,2',
            'tva' => 'nullable|integer',
            'publication_type' => 'nullable|array',
            'teaching_modalities' => 'nullable|array',
            'link_object' => 'required|array',
            'fields' => 'required|array',
            'similar_products_relation' => 'nullable|array',
            'commercial_chapters' => 'nullable|array',
            'exports' => 'nullable|array',
            'partners' => 'nullable|array',
            'access_level' => 'nullable|string',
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

        // Creaye a new product
        $product = new Product();



        // Assign all values, default status at en_cours 
        $product->title = $requestData['title'];
        $product->short_title = $requestData['short_title'] ?? null;
        $product->custom_offer = $requestData['custom_offer'] ?? false;
        $product->status = ProductStatus::from('en_cours');
        $product->created_at = Carbon::now('Europe/Paris');
        $product->created_by = $user->id;

        // Assign public_type from linked table
        if ($requestData['public_type'] !== null) {
            $publicType = PublicType::where('name', '=', $requestData['public_type'])->first();
            if ($publicType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de public n\'existe pas'
                    ]
                );
            }
            $product->public_type_id = $publicType->id;
        }

        // Attach formation 
        $product->formation_id = $requestData['link_object']['id'];
        $linkedFormation = Formation::find($requestData['link_object']['id']);
        // Assign type from the formation
        $requestData['type'] = $requestData['link_object']['type'];
        // Generate internal code with the link function
        $internalCode = $this->generateInternalCode($requestData, $linkedFormation->domain_id, $linkedFormation->sub_domain_id);
        $product->internal_code = $internalCode;
        // Find related public_type
        $publicType = PublicType::where('name', '=', $requestData['public_type'])->first();
        // Assign public_type_id if it exists
        if ($publicType !== null) {
            $product->public_type_id = $publicType->id;
        }

        $product->save();

        // Exports handler
        foreach ($requestData['exports'] as $export) {
            $findExport = Export::where('name', '=', $export['name'])->first();
            if ($findExport) {
                // If export is in the array remove it
                $product->exports()->attach($findExport->id,);
            }
        }


        // Create a price type and assign it
        if ($requestData['price_type'] !== null && is_float((float)$requestData['selling_price'])) {
            // Find price type
            $priceType = PriceType::where("name", "=", $requestData['price_type'])->first();
            if ($priceType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de tarif n\'existe pas'
                    ]
                );
            }
            // Attach price type with amount
            $productPrice = new ProductPrice();
            $productPrice->product_id = $product->id;
            $productPrice->price_type_id =  $priceType->id;
            $productPrice->amount = $requestData['selling_price'] ?? 0;
            $productPrice->margin = $requestData['margin'] ?? 0;
            $productPrice->tva = $requestData['tva'] ?? 0;
            $productPrice->save();
        }

        // Find linked teaching_modalities
        if ($requestData['teaching_modalities'] !== null && count($requestData['teaching_modalities']) > 0) {
            $teachingNames = array_map(function ($item) {
                return $item['name'];
            }, $requestData['teaching_modalities']);
            $teachingModalities = TeachingModalitie::whereIn('name', $teachingNames)->pluck('id')->toArray();
            $product->teaching_modalities()->sync($teachingModalities);
        }
        // Find linked funders
        if ($requestData['funders'] !== null && count($requestData['funders']) > 0) {
            $fundersNames = array_map(fn($item) => $item['name'], $requestData['funders']);
            $funders = Funder::whereIn('name', $fundersNames)->pluck('id')->toArray();
            $product->funders()->sync($funders);
        }

        // Link admin_site
        if ($requestData['admin_site'] !== null && is_string($requestData['admin_site'])) {
            $admin_site = Site::where('name', $requestData['admin_site'])->where('is_admin', true)->first();
            $product->admin_site_id = $admin_site ? $admin_site->id : null;
        }

        // Link access level
        if ($requestData['access_level'] !== null && is_string($requestData['access_level'])) {
            $access_level = AccessLevel::where('name', $requestData['access_level'])->first();
            $product->access_level_id = $access_level ? $access_level->id : null;
        }

        // partners
        if ($requestData['partners'] !== null && is_array($requestData['partners']) && count($requestData['partners']) > 0) {
            foreach ($requestData['partners'] as $partnerData) {
                $partner = Partner::where('name', $partnerData['name'])->first();
                if ($partner === null) {
                    return response()->json([
                        'status' => 422,
                        'error' => 'Le partner "' . $partnerData['name'] . '" n\'existe pas'
                    ]);
                }
                $isSecondary = isset($partnerData['is_secondary']) ? $partnerData['is_secondary'] : false;
                $product->partners()->attach($partner->id, [
                    'is_secondary' => $isSecondary
                ]);
            }
        }

        // Assign new similar products
        if (isset($requestData['similar_products_relation']) && count($requestData['similar_products_relation']) > 0) {
            // Fetch all IDs from the request
            $relationIds = array_column($requestData['similar_products_relation'], 'id');

            // Fetch all related products in a single query
            $relatedProducts = Product::whereIn('id', $relationIds)->get();

            if ($relatedProducts->count() === 1) {
                // Single product: Use its existing group ID or fallback to its own ID
                $groupId = $relatedProducts->first()->similar_products_relation ?? $relatedProducts->first()->id;
                $product->similar_products_relation = $groupId;
            } else {
                // Multiple products: Assign a new group ID
                $groupId = $relatedProducts->first()->id;
                $product->similar_products_relation = $groupId;

                // Update similar_products_relation for all related products
                foreach ($relatedProducts as $relatedProduct) {
                    if ($relatedProduct->similar_products_relation !== $groupId) {
                        $relatedProduct->similar_products_relation = $groupId;
                        $relatedProduct->save();
                    }
                }
            }
        } else {
            // No similar products: Assign its own ID
            $product->similar_products_relation = $product->id;
        }

        $product->save();



        // Assign new commercial_chapters
        if (isset($requestData['commercial_chapters']) && count($requestData['commercial_chapters']) > 0) {
            foreach ($requestData['commercial_chapters'] as $commercialChapter) {
                // Find commercial chapter and if it s not null add the relation in the product_commercial_chapters table
                $findChapter = CommercialChapter::find($commercialChapter['id']);
                if ($findChapter !== null) {
                    $product->commercial_chapters()->attach([$findChapter->id]);
                }
            }
        }
        // Create the link object


        foreach ($requestData['fields'] as $field) {
            $productField = new ProductField();
            $fieldType = FieldType::where('name', $field['name'])->first();
            $productField->product_id = $product->id;
            if ($fieldType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de champ n\'existe pas' . $field['name']
                    ]
                );
            }
            $productField->field_type_id = $fieldType->id;
            $productField->content = null;

            if ($field['content'] !== null && $field['content'] !== "") {
                if (isset($field['content']) && !empty($field['content'])) {
                    $productField->content = $field['content'];
                }
            }

            $product->fields()->save($productField);
        }

        $historyController = new HistorieController();
        $historyController->addEvent($product->id, "product", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre produit a bien été ajouté',
                'content' => new ProductRessource($product->getReturnProduct(), true),
            ]
        );
    }

    /**
     * @OA\Put(
     *     path="/products/update/{id}",
     *     summary="Modifier un produit",
     *     tags={"Products"},
     *     @OA\RequestBody(
     *         required=true,
     *         @OA\JsonContent(ref="#/components/schemas/Product", required={"status"})
     *     ),
     *     @OA\Response(
     *         response=201,
     *         description="Produit modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Product")
     *     )
     * )
     */
    public function update(Request $request, int $id): JsonResponse
    {
        $messages = [
            'size' => 'Un élémenent ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon Duration",
            'required' => "Les champs requis doivent être complétés, :attribute",
        ];

        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'public_type' => 'nullable|string',
            'short_title' => 'nullable|string',
            'admin_site' => 'nullable|string',
            'custom_offer' => 'nullable|boolean',
            'funders' => 'nullable|array',
            'price_type' => 'nullable|string',
            'selling_price' => 'nullable|decimal:0,2',
            'margin' => 'nullable|decimal:0,2',
            'tva' => 'nullable|integer',
            'publication_type' => 'nullable|array',
            'teaching_modalities' => 'nullable|array',
            'fields' => 'required|array',
            'similar_products_relation' => 'nullable|array',
            'commercial_chapters' => 'nullable|array',
            'partners' => 'nullable|array',
            'exports' => 'nullable|array',
            'access_level' => 'nullable|string',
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

        // Find the product to update
        $product = Product::find($id);
        if (!$product) {
            return response()->json(
                [
                    'status' => 404,
                    'error' => 'Produit non trouvé'
                ]
            );
        }

        // Update basic product information
        $product->title = $requestData['title'];
        $product->short_title = $requestData['short_title'] ?? null;
        $product->custom_offer = $requestData['custom_offer'] ?? false;
        $product->updated_at = Carbon::now('Europe/Paris');
        $product->updated_by = $user->id;

        // Update public_type from linked table
        if ($requestData['public_type'] !== null) {
            $publicType = PublicType::where('name', '=', $requestData['public_type'])->first();
            if ($publicType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de public n\'existe pas'
                    ]
                );
            }
            $product->public_type_id = $publicType->id;
        } else {
            $product->public_type_id = null;
        }

        // Update admin_site
        if ($requestData['admin_site'] !== null && is_string($requestData['admin_site'])) {
            $admin_site = Site::where('name', $requestData['admin_site'])->where('is_admin', true)->first();
            $product->admin_site_id = $admin_site ? $admin_site->id : null;
        } else {
            $product->admin_site_id = null;
        }

        // Update access level
        if ($requestData['access_level'] !== null && is_string($requestData['access_level'])) {
            $access_level = AccessLevel::where('name', $requestData['access_level'])->first();
            $product->access_level_id = $access_level ? $access_level->id : null;
        } else {
            $product->access_level_id = null;
        }

        $product->save();

        // Update price type and amount
        if ($requestData['price_type'] !== null && is_float((float)$requestData['selling_price'])) {
            // Find price type
            $priceType = PriceType::where("name", "=", $requestData['price_type'])->first();
            if ($priceType == null) {
                return response()->json(
                    [
                        'status' => 422,
                        'error' => 'Ce type de tarif n\'existe pas'
                    ]
                );
            }
            // If the formation field exists, update its content else insert it
            DB::table("product_prices")->updateOrInsert(
                [
                    'product_id' => $product->id,
                ],
                [
                    'price_type_id' => $priceType->id,
                    'amount' => $requestData['selling_price'] ?? 0,
                    'margin' => $requestData['margin'] ?? 0,
                    'tva' => $requestData['tva'] ?? 0,
                ]
            );
        } else {
            // Remove price if not provided
            ProductPrice::where('product_id', $product->id)->delete();
        }

        // Get the actual exports 
        $activeExports = $product->exports;

        // Remove all actual elements
        foreach ($activeExports as $export) {
            $product->exports()->detach($export->id,);
        }

        if (isset($requestData['exports']) && count($requestData['exports']) > 0) {
            // Recreate the actual exports
            foreach ($requestData['exports'] as $export) {
                $findExport = Export::where('name', '=', $export['name'])->first();
                if ($findExport) {
                    // If export is in the array remove it
                    $product->exports()->attach($findExport->id,);
                }
            }
        }

        // Update teaching_modalities
        if ($requestData['teaching_modalities'] !== null && count($requestData['teaching_modalities']) > 0) {
            $teachingNames = array_map(function ($item) {
                return $item['name'];
            }, $requestData['teaching_modalities']);
            $teachingModalities = TeachingModalitie::whereIn('name', $teachingNames)->pluck('id')->toArray();
            $product->teaching_modalities()->sync($teachingModalities);
        } else {
            $product->teaching_modalities()->sync([]);
        }

        // Update funders
        if ($requestData['funders'] !== null && count($requestData['funders']) > 0) {
            $fundersName = array_map(function ($item) {
                return $item['name'];
            }, $requestData['funders']);
            $funders = Funder::whereIn('name', $fundersName)->pluck('id')->toArray();
            $product->funders()->sync($funders);
        } else {
            $product->funders()->sync([]);
        }

        // Update similar products relation
        if (isset($requestData['similar_products_relation']) && count($requestData['similar_products_relation']) > 0) {
            // Fetch all IDs from the request
            $relationIds = array_column($requestData['similar_products_relation'], 'id');

            // Fetch all related products in a single query
            $relatedProducts = Product::whereIn('id', $relationIds)->get();

            if ($relatedProducts->count() === 1) {
                // Single product: Use its existing group ID or fallback to its own ID
                $groupId = $relatedProducts->first()->similar_products_relation ?? $relatedProducts->first()->id;
                $product->similar_products_relation = $groupId;
            } else {
                // Multiple products: Assign a new group ID
                $groupId = $relatedProducts->first()->id;
                $product->similar_products_relation = $groupId;

                // Update similar_products_relation for all related products
                foreach ($relatedProducts as $relatedProduct) {
                    if ($relatedProduct->similar_products_relation !== $groupId) {
                        $relatedProduct->similar_products_relation = $groupId;
                        $relatedProduct->save();
                    }
                }
            }
        } else {
            // No similar products: Assign its own ID
            $product->similar_products_relation = $product->id;
        }

        // Update partners
        if ($requestData['partners'] !== null && is_array($requestData['partners']) && count($requestData['partners']) > 0) {
            $product->partners()->detach();
            
            foreach ($requestData['partners'] as $partnerData) {
                $partner = Partner::where('name', $partnerData['name'])->first();
                if ($partner === null) {
                    return response()->json([
                        'status' => 422,
                        'error' => 'Le partner "' . $partnerData['name'] . '" n\'existe pas'
                    ]);
                }
                $isSecondary = isset($partnerData['is_secondary']) ? $partnerData['is_secondary'] : false;
                $product->partners()->attach($partner->id, [
                    'is_secondary' => $isSecondary
                ]);
            }
        } else {
            $product->partners()->detach();
        }

        $product->save();

        // Update commercial_chapters
        if (isset($requestData['commercial_chapters']) && count($requestData['commercial_chapters']) > 0) {
            // Detach all existing commercial chapters
            $product->commercial_chapters()->detach();

            // Attach new commercial chapters
            foreach ($requestData['commercial_chapters'] as $commercialChapter) {
                $findChapter = CommercialChapter::find($commercialChapter['id']);
                if ($findChapter !== null) {
                    $product->commercial_chapters()->attach([$findChapter->id]);
                }
            }
        } else {
            $product->commercial_chapters()->detach();
        }

        // Update fields
        if (isset($requestData['fields']) && count($requestData['fields']) > 0) {
            // Get existing field IDs
            // $existingFieldIds = $product->fields()->pluck('id', 'field_type_id')->toArray();
            // $updatedFieldTypeIds = [];
            foreach ($requestData['fields'] as $field) {
                $fieldType = null;

                // Find by id in request
                if (isset($field['field_type_id'])) {
                    $fieldTypeId = $field['field_type_id'];
                    $fieldType = FieldType::find($fieldTypeId);
                } else {
                    // Find by name if no id
                    $fieldType = FieldType::where('name', $field['name'])->first();
                }

                if ($fieldType == null) {
                    return response()->json(
                        [
                            'status' => 422,
                            'error' => 'Ce type de champ n\'existe pas'
                        ]
                    );
                }

                // If the formation field exists, update its content else insert it
                DB::table("product_fields")->updateOrInsert(
                    [
                        'product_id' => $product->id,
                        'field_type_id' => $fieldType->id,
                    ],
                    [
                        'content' => $field['content'] ?? null,
                    ]
                );
            }
        }

        $historyController = new HistorieController();
        $historyController->addEvent($product->id, "product", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre produit a bien été mis à jour',
                'content' => new ProductRessource($product->getReturnProduct(), true),
            ]
        );
    }
    /**
     * @OA\Get(
     *     path="/products/status/{type}",
     *     summary="Modifier le statut d'un produit",
     *     tags={"Products"},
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
     *         @OA\JsonContent(ref="#/components/schemas/Product")
     *     )
     * )
     */
    public function changeStatus(Product $product, $type): JsonResponse
    {
        $product->status = ProductStatus::from($type);
        $product->updated_at = Carbon::now('Europe/Paris');
        $product->updated_by = 1;

        if ($type == "archive") {
            $product->similar_products_relation = null;
        }

        $product->save();
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($product->id, "product", $user);

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre produit a bien été mis à jour',
                'content' => new ProductRessource($product, false),
            ]
        );
    }

    /**
     * @OA\Get(
     *     path="/export/update/{product}/{exportName}",
     *     summary="Modifier les exports d'un produit",
     *     tags={"Products with exports"},
     *     @OA\Parameter(
     *         name="id", in="query", description="Product ID", required=true,
     *          @OA\Schema(
     *             type="string"
     *         )
     *      ),
     * @OA\Parameter(
     *         name="name", in="query", description="Export", required=true,
     *          @OA\Schema(
     *             type="string"
     *         )
     *      ),
     *     
     *     @OA\Response(
     *         response=200,
     *         description="Export modifié",
     *         @OA\JsonContent(ref="#/components/schemas/Product")
     *     )
     * )
     */
    public function updateExport(Product $product, string $name, Request $request): JsonResponse
    {
        // If user doesnt have rights send him an error back
        $user = $request->user();
        if (!$user->hasRights('EDIT', 'EXPORT')) {
            return  response()->json([
                'status' => 401,
                'error' => "Vous n'avez pas les droits pour effectuer cette action"
            ]);
        }

        // Find the export by name
        $export = Export::where('name', '=', $name)->first();

        // If export doesnt exist throw an error
        if (!$export) {
            return  response()->json([
                'status' => 404,
                'error' => "Cette fonctionnalité d'export est inconnue"
            ]);
        }

        // Get the actual exports name
        $activeExportNames = $product->exports->pluck('name')->toArray();

        // If export is in the array remove it
        if (in_array($name,  $activeExportNames)) {
            $product->exports()->detach($export->id);
        } else {
            $product->exports()->attach($export->id,);
        }

        return response()->json(
            [
                'status' => 200,
                'message' => 'Votre produit a bien été mis à jour',
                'content' => new ProductExportRessource($product, false),
            ]
        );
    }

    public function duplicate(Request $request, Product $product): JsonResponse
    {
        $messages = [
            'size' => 'Un élémennt ne respecte pas la taille indiqué',
            'in' => "Un élément n'est pas du bon type",
            'required' => "Les champs requis doivent être complétés",
        ];
        $validator = Validator::make($request->all(), [
            'title' => 'required|string',
            'id' => 'nullable|int',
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

        // Find if a product exist already, and send an error if its the case
        $findProduct = Product::where('title', $requestData['title']);

        if ($findProduct->exists()) {
            return response()->json(
                [
                    'status' => 409,
                    'error' => 'Un produit avec le même titre existe déjà'
                ]
            );
        }

        DB::beginTransaction();

        try {
            // Duplication du product et des champs
            $newProduct = $product->replicate();
            unset($newProduct->id); // Ensure a new ID is generated
            $newProduct->title = $requestData['title'];

            // If id is defined, attach new formation id, if not get the old one 
            $newProduct->formation_id = $requestData['id'] !== 0 ? $requestData['id'] : $product->formation_id;
            $linkedFormation = Formation::find($newProduct->formation_id);

            // Add this to request data array to match the internal code generation
            $requestData['type'] =  $linkedFormation->type;
            $requestData['link_object']['id'] =  $linkedFormation->id;
            $internalCode = $this->generateInternalCode($requestData, $linkedFormation->domain_id, $linkedFormation->sub_domain_id);
            $newProduct->internal_code = $internalCode;

            // Default status at en_cours
            $newProduct->status = ProductStatus::from("en_cours");

            // Change the created_at and updated_at at now
            $newProduct->created_at = Carbon::now('Europe/Paris');
            $newProduct->updated_at = Carbon::now('Europe/Paris');

            // Change the created_by at the user id
            $newProduct->created_by = request()->user()->id;
            $newProduct->save();

            // If previous element is part of simialr formation relation, we can suppose this one too
            $newProduct->similar_products_relation = $product->similar_products_relation !== $product->id ? $product->similar_products_relation : $newProduct->id;

            // Duplicate fields
            foreach ($product->fields as $field) {
                $newField = $field->replicate(['id', 'name', 'displayed_title', 'max_length', 'is_active', 'tooltip', 'is_configurable', 'default_content', 'input_type']);
                $newField->product_id = $newProduct->id;
                $newField->save();
            }

            // Copy all the related tables
            foreach ($product->teaching_modalities as $teachingModalitie) {
                $newProduct->teaching_modalities()->attach($teachingModalitie->id);
            }
            foreach ($product->funders as $funder) {
                $newProduct->funders()->attach($funder->id);
            }
            foreach ($product->commercial_chapters as $commercialChapter) {
                $newProduct->commercial_chapters()->attach($commercialChapter->id);
            }

            // Create a new price entry and assign it to our new product
            if ($product->price !== null) {
                $newProductPrice = new ProductPrice();
                $newProductPrice->product_id = $newProduct->id;
                $newProductPrice->price_type_id = $product->price->price_type_id;
                $newProductPrice->amount = $product->price->amount;
                $newProductPrice->save();
            }

            $newProduct->save();

            DB::commit();
        } catch (\Exception $e) {
            dd($e);
            DB::rollBack();
            return response()->json(['status' => 500, 'error' => 'Une erreur est survenue lors de la duplication.']);
        }
        $user = request()->user();

        $historyController = new HistorieController();
        $historyController->addEvent($newProduct->id, "product", $user);

        return response()->json(
            [
                'status' => 201,
                'message' => 'Votre produit a bien été dupliqué',
                'content' => new ProductRessource($newProduct->getReturnProduct(), true),
            ]
        );
    }


    public function generateInternalCode(array $requestData, int $domainId, int | null $subdomainId): string
    {
        // DomainCode, first character of name in capitalize
        $domainCode = (string) ucfirst(Domain::find($domainId)->code);
        // SubDomainCode, string A to G
        $subDomainCode = $subdomainId !== null ? (string) SubDomain::find($subdomainId)->code : 0;
        // CertificationCode, based on customArray on top of the file, and which is nonsense
        $type = $requestData['type'];
        $certifType = "";
        // If it's not a certification, define by default "NO"
        if (strtolower($type) !== "certification") {
            $certifType = "NO";
            // If it's a bloc modif to "BL"
            if (strtolower($type) == "block" || strtolower($type) == "bloc") {
                $certifType = "BL";
            }
        } else {
            // Find in the models by the children type 
            $certificationTypeModel = null;
            if (isset($requestData['link_object']['type']) && $type == "CERTIFICATION") {

                $certificationTypeModel = CertificationType::where('name', $requestData['link_object']['type'])->first();
            }
            $certifType = "NO";
            // If model not null, find the code
            if ($certificationTypeModel !== null) {
                $certifType = $certificationTypeModel->code;
            }
        }
        // Level Determination, 3 à 8 or 0
        $level = !isset($requestData['level']) ? '0' : (string) $requestData['level'];
        // Get all the products already linked to the subdomain
        $productsInTargetSubDomain = DB::select('SELECT COUNT(p.id) FROM products as p LEFT JOIN formations as f ON f.id = ? WHERE f.sub_domain_id = ?', [$requestData['link_object']['id'], $subdomainId])[0]->count;
        // Add one to get the position of the new element
        $positionOfNewProductInSubDomain = str_pad($productsInTargetSubDomain + 1, 4, "0", STR_PAD_LEFT);

        // X = Custom Product, S = Standard Product
        $productType = false ? 'X' : 'S';

        // Format example : Domain first letter, Subdomain abreviation, Certification type, Level, Number of products in sub domain, Custom (X) or Standard (S):
        // DEN360027X
        $internalCode = $domainCode . $subDomainCode . $certifType . $level . $positionOfNewProductInSubDomain . $productType;
        return $internalCode;
    }
}
