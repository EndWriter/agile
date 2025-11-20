<?php

namespace App\Http\Controllers\Api\External\Nodevo;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\CertificationType;
use App\Models\Formation;
use App\Models\Module;
use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use League\HTMLToMarkdown\HtmlConverter;

class ProductController extends Controller
{
    /**
     * @OA\Get(
     *     path="/external/nodevo/products",
     *     tags={"External APIs"},
     *     summary="",
     *     operationId="ExternalNodevoGetProducts",
     *     security={{"bearerAuth":{}}},
     *     @OA\Parameter(
     *           name="page", in="query", required=false, description="Page to retrieve",
     *           @OA\Schema( type="integer", default=1)
     *     ),
     *     @OA\Parameter(
     *          name="page_size", in="query", required=false, description="Number of products per page",
     *          @OA\Schema( type="integer", default=10)
     *     ),
     *     @OA\Response(
     *         response=401,
     *         description="Unauthenticated",
     *     ),
     *     @OA\Response(
     *          response=403,
     *          description="Forbidden invalid token",
     *     ),
     *     @OA\Response(
     *         response=200,
     *         description="Successful operation",
     *         @OA\JsonContent(type="object",
     *              @OA\Property(property="current_page", type="integer", example=1),
     *              @OA\Property(property="last_page", type="integer", example=5),
     *              @OA\Property(property="per_page", type="integer", example=10),
     *              @OA\Property(property="total", type="integer", example=50),
     *              @OA\Property(property="data", type="array",
     *                  @OA\Items(type="object",
     *                      @OA\Property(property="id", type="integer", example=1),
     *                      @OA\Property(property="ypareo_id", type="string", example="YP123456"),
     *                      @OA\Property(property="short_title", type="string", example="Short Title"),
     *                      @OA\Property(property="published", type="boolean", example=true),
     *                      @OA\Property(property="title", type="string", example="Full Title of the Product"),
     *                      @OA\Property(property="public_type", type="string", example="FI"),
     *                      @OA\Property(property="domain", type="string", example="Domain Name"),
     *                      @OA\Property(property="sites", type="array",
     *                          @OA\Items(type="object",
     *                              @OA\Property(property="id", type="integer", example=1),
     *                              @OA\Property(property="name", type="string", example="Site Name"),
     *                              @OA\Property(property="address", type="string", example="123 Main St, City, Country")
     *                          )
     *                      ),
     *                      @OA\Property(property="level", type="string", example="1"),
     *                      @OA\Property(property="certification_type", type="string", example="Certification Type"),
     *                      @OA\Property(property="hour_duration", type="integer", example=40),
     *                      @OA\Property(property="price", type="number", format="float", example=199.99),
     *                      @OA\Property(property="external_code", type="string", example="EXT123456"),
     *                      @OA\Property(property="cpf_eligible", type="boolean", example=true),
     *                      @OA\Property(property="description", type="array",
     *                          @OA\Items(type="object",
     *                              @OA\Property(property="title", type="string", example="Description Title"),
     *                              @OA\Property(property="content", type="string", example="Description content in Markdown format")
     *                          )
     *                      ),
     *                      @OA\Property(property="extra", type="array",
     *                           @OA\Items(type="object",
     *                               @OA\Property(property="title", type="string", example="Extra Title"),
     *                               @OA\Property(property="content", type="string", example="Extrat content")
     *                           )
     *                      ),
     *                      @OA\Property(property="path_type", type="boolean", example=false),
     *                      @OA\Property(property="partners", type="array",
     *                          @OA\Items(type="object",
     *                              @OA\Property(property="id", type="integer", example=1),
     *                              @OA\Property(property="name", type="string", example="Partner Name"),
     *                              @OA\Property(property="logo", type="string", example="<Base64 image data>"),
     *                          )
     *                      )
     *                  )
     *              )
     *         )
     *     )
     * )
     */
    public function index(Request $request)
    {
        $size = $request->query('page_size', 10);

        $products = Product::with([
            'formation',
            'formation.domain',
            'formation.sites',
            'formation.element',
            'formation.element.certification',
        ])
            ->where('status', ProductStatus::publie)
            ->whereHas('exports', function ($query) {
                $query->where('exports.name', 'Site web');
            })
            ->paginate($size);


        $certificationTypesNames = CertificationType::pluck('name', 'id');

        $products->getCollection()->transform(function ($product)  use ($certificationTypesNames) {
            return self::transformProduct($product, $certificationTypesNames);
        });

        return response()->json($products);
    }

    protected static function transformProduct($product, $certificationTypesNames=[])
    {
        $formation = $product->formation ?? null;
        $certification = $formation?->element?->certification ?? null;

        $subQuery = Formation::withLinkedData()
            ->where('formations.id', $formation?->id)
            ->distinct()
            ->select('modules.id');

        $sums = Module::select(DB::raw("sum(quarter_day_duration) as total_quarter, sum(hours_duration) as total_hours"))
            ->joinSub($subQuery, 'formation_modules', function ($join) {
                $join->on('modules.id', '=', 'formation_modules.id');
            })
            ->first();

        $duration = ($sums->total_quarter * 1.75) + $sums->total_hours;
        $converter = new HtmlConverter();

        $descriptions = $product->getFieldsWithTitles()
            ->concat($formation->getFieldsWithTitles())
            ->map(function ($field) use ($converter) {
                return [
                    'title' => $field->title ?? '',
                    'content' =>  $field->content ? $converter->convert($field->content) : null,
                ];
            });

        return [
            'id' => $product->id,
            'ypareo_id' => $product->ypareo_id,
            'short_title' => $product->short_title,
            'published' => $product->status == ProductStatus::publie->value,
            'title' => $product->title,
            'public_type' => $product->public_type?->name ?? '',
            'domain' => $formation->domain?->name,
            'sites' => $formation->sites->filter(function ($site) {
                    return $site->pivot->is_training_site == true;
                })->transform(function ($site) {
                    return [
                        'id' => $site->id,
                        'name' => $site->name,
                        'address' => $site->address,
                    ];
                }),
            'level' => $formation->level ?? '',
            'certification_type' => @$certificationTypesNames[$certification->certification_type_id] ?? '',
            'hour_duration' => $duration,
            'price' => $product->price?->amount ?? 0,
            'external_code' => $certification->external_code ?? '',
            'cpf_eligible' => $certification->cpf_eligible ?? false,
            'description' => $descriptions,
            'extra' => [
                // undefined for the moment
            ],
            'path_type' => $formation->is_long_formation ?? false,
            'partners' => [
                // undefined for the moment
            ],

        ];
    }

}
