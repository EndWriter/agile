<?php

namespace App\Http\Resources;

use App\Models\Funder;
use App\Models\Historie;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\HelperController;
use App\Models\AccessLevel;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Domain;
use App\Models\Image;
use App\Models\Module;
use App\Models\Product;
use App\Models\ProductField;
use App\Models\Site;
use App\Models\Skill;
use App\Models\User;
use App\Models\ProductFunders;
use App\Models\ProductSite;
use App\Models\FormationElement;
use App\Models\PublicType;
use App\Models\SubDomain;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use DB;

use function PHPSTORM_META\map;

class ProductRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function findLinkedObject(string $type, int|null  $module_id, int|null $block_id, int|null $skill_id, int|null $certification_id): ModuleRessource|SkillRessource|BlockRessource|CertificationRessource|null
    {
        switch (strtoupper($type)) {
            case 'MODULE':
                return new ModuleRessource(Module::find($module_id), true);
            case 'SKILL':
                return new SkillRessource(Skill::find($skill_id), true);
            case 'BLOCK':
                return new BlockRessource(Block::find($block_id), true);
            case 'CERTIFICATION':
                return new CertificationRessource(Certification::find($certification_id), true);
            default:
                break;
        }
        return null;
    }

    public function toArray(Request $request): array
    {
        $includeChildren = null;
        $commercialChapters = null;
        $similarProducts = null;

        if ($this->includeChildren) {
            $sortedFields = $this->getFieldsWithTitles();
            $type = $this->getFormationType();
            $includeChildren =  $this->getFormation();

            $commercialChapters = $this->commercial_chapters->map(function ($commercialChapter, $index) {

                // Decode the JSON of pages
                $json = json_decode($commercialChapter->json, true);

                // Iterate through pages and replace image id by actual images
                foreach ($json['pages'] as $pageIndex => $page) {
                    foreach ($page as $key => $item) {
                        if (str_contains($key, 'image_source')) {
                            if (!is_int($item)) {
                                continue;
                            }
                            $image = Image::find($item);
                            if ($image) {
                                // Convert image binary data to base64, ensure the data is a string first
                                $imageData = is_resource($image->image_data)
                                    ? stream_get_contents($image->image_data)
                                    : $image->image_data;
                                $html_data = htmlspecialchars($imageData);
                                // Convert to base64
                                $json['pages'][$pageIndex][$key] = $html_data;
                            }
                        }
                    }
                }
                // Assign the modified pages back to the commercial chapter
                $pages = $json['pages'];
                json_encode($pages, JSON_UNESCAPED_UNICODE);

                return [
                    'id' => $commercialChapter->id,
                    'is_visible' => true,
                    'title' => $commercialChapter->title,
                    'json' => $pages,
                    'section_order' => $index + 1,
                    'program_id' => 0,
                    'section_id' => 0,
                    'type' => "Commercial",
                    'page_counter' => count($pages),
                ];
            })->values()->toArray();

            // Find the similar products
            $similarProducts = new SimilarProductCollection(
                Product::withLinkedData()
                    ->where('similar_products_relation', $this->similar_products_relation !== null ? $this->similar_products_relation : $this->id)
                    ->where('products.id', '!=', $this->id)
                    ->whereIn('products.status', ["publie", "valide"])
                    ->groupBy(['products.id', 'certification_types.name', 'formation_elements.type'])
                    ->get(['products.*', 'certification_types.name as certification_type', DB::raw("SUM(COALESCE(NULLIF(modules.quarter_day_duration, 0) * 1.75, modules.hours_duration, 0)::float)  as hours_duration"), 'formation_elements.type as type']),
                true
            );
        }
        $domain = null;
        if ($this->formation->domain_id !== null) {
            $domain = Domain::find($this->formation->domain_id);
            $domain = $domain->name;
        }
        $publicType = null;
        if ($this->public_type_id !== null) {
            $publicType = PublicType::where("id",  "=", $this->public_type_id)->pluck('name')[0];
        }
        $price = $this->price;
        $margin = null;
        $tva = null;
        if ($price !== null) {
            if (isset($price->margin) && $this->includeChildren) {
                $margin = $price->margin;
            }
            if (isset($price->tva) && $this->includeChildren) {
                $tva = $price->tva;
            }
            if (isset($price->amount)) {
                $price = $price->amount;
            }
        }

        $partners = $this->partners->map(function ($partner) {
            return [
                'name' => $partner->name,
                'is_secondary' => $partner->pivot->is_secondary
            ];
        });

        $access_level = null;
        if ($this->access_level !== null) {
            $access_level = AccessLevel::find($this->access_level->id);
            $access_level = $access_level->name;
        }

        return [
            'id' => $this->id,
            'title' => $this->title,
            'status' => $this->status,
            'internal_code' => $this->internal_code,
            'is_custom' => $this->getIsCustom(),
            'custom_offer' => $this->custom_offer,
            'accreditation_month_duration' => $this->getAccreditationMonthDuration(),
            'type' =>  $this->type,
            'domain' => $domain,
            'selling_price' => $price,
            'price_type' => $this->getPriceTypeName(),
            'margin' => $margin,
            'tva' => $tva,
            'admin_site' => $this->getAdminSiteName(),
            'public_type' => $publicType,
            'short_title' => $this->short_title,
            'exports' => $this->exports->select('id', 'name')->toArray(),
            'teaching_modalities' => $this->includeChildren ? $this->getTeachingModalitiesName() : null,
            'funders' => $this->funders,
            'access_level' => $access_level,
            'partners' => $partners,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'hours_duration' => !isset($this->hours_duration) && $this->hours_duration == null  ? 0 : (float) $this->hours_duration,
            'similar_products_relation' => $similarProducts,
            'commercial_chapters' => $this->includeChildren ? $commercialChapters : null,
            'fields' => $this->includeChildren ? $sortedFields : null,
            'link_object' => $this->includeChildren ? $includeChildren : null,
            'created_by' => new UserResource(User::find($this->created_by), false),
            "certif_type" => $this->certification_type !== null ?  $this->certification_type : null
        ];
    }
}
