<?php

namespace App\Http\Resources;

use App\Http\Controllers\HelperController;
use App\Models\Domain;
use App\Models\Image;
use App\Models\SubDomain;
use Illuminate\Http\Request;

class SimilarProductRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $includeChildren = null;
        $commercialChapters = null;

        if ($this->includeChildren) {
            $sortedFields = $this->getFieldsWithTitles();
            $includeChildren =  $this->getFormation();
        }
        $domain = null;
        $domain = Domain::find($this->domain_id);
        if ($domain !== null) {
            $domain = $domain->name;
        }

        $publicType = $this->public_type;
        if ($publicType !== null && !is_string($publicType)) {
            $publicType = $publicType->toArray()['name'];
        }

        $price = $this->price;
        if ($price !== null) {
            $price = $price->amount;
        }
        return [
            'id' => $this->id,
            'title' => $this->title,
            'status' => $this->status,
            'internal_code' => $this->internal_code,
            'type' =>  $this->type,
            'selling_price' => $price,
            'price_type' => $this->getPriceTypeName(),
            'admin_site' => $this->getAdminSiteName(),
            'public_type' => $publicType,
            'short_title' => $this->short_title,
            'teaching_modalities' => $this->includeChildren ? $this->getTeachingModalitiesName() : null,
            'funders' => $this->funders,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'hours_duration' => !isset($this->hours_duration) && $this->hours_duration == null  ? 0 : (float) $this->hours_duration,
            'similar_products_relation' =>  null,
            'commercial_chapters' => $this->includeChildren ? $commercialChapters : null,
            'fields' => $this->includeChildren ? $sortedFields : null,
            'link_object' => $this->includeChildren ? $includeChildren : null,
            "certif_type" => $this->certification_type !== null ?  $this->certification_type : null

        ];
    }
}
