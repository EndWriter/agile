<?php

namespace App\Http\Resources;

use App\Models\Funder;
use App\Models\Historie;
use App\Http\Controllers\ProgramController;
use App\Http\Controllers\HelperController;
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

class ProductExportRessource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */


    public function toArray(Request $request): array
    {
        $domain = null;
        if ($this->formation->domain_id !== null) {
            $domain = Domain::find($this->formation->domain_id);
            $domain = $domain->name;
        }
        $publicType = null;
        if ($this->public_type_id !== null) {
            $publicType = PublicType::where("id",  "=", $this->public_type_id)->pluck('name')[0];
        }
        return [
            'id' => $this->id,
            'title' => $this->title,
            'status' => $this->status,
            'internal_code' => $this->internal_code,
            'type' =>  $this->type,
            'domain' => $domain,
            'public_type' => $publicType,
            'short_title' => $this->short_title,
            'exports' => $this->exports->pluck('name'),
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'created_by' => new UserResource(User::find($this->created_by), false),
        ];
    }
}
