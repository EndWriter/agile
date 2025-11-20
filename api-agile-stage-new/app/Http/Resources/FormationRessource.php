<?php

namespace App\Http\Resources;

use App\Http\Controllers\HelperController;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Domain;
use App\Models\FieldType;
use App\Models\FormationField;
use App\Models\Module;
use App\Models\Site;
use App\Models\Skill;
use App\Models\SubDomain;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\DB;

class FormationRessource extends CustomJsonResource
{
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

    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $type = $this->element;
        $includeChildren = null;

        $helperController = new HelperController();

        $sites = [];
        $publicTypes = [];

        foreach ($this->publicTypes as $publicType) {
            $publicTypes[] = !$this->includeChildren ? $publicType->name : ['id' => $publicType->id, "name" => $publicType->name];
        };

        $domain = null;
        $domain = Domain::find($this->domain_id);
        if ($domain !== null) {
            $domain = $domain->name;
        }

        $subDomain = null;
        $subDomain = SubDomain::find($this->sub_domain_id);
        if ($subDomain !== null) {
            $subDomain = $subDomain->name;
        }

        if ($this->includeChildren) {

            $rawQueryTrainingSites = DB::select("SELECT site_id FROM formation_sites WHERE formation_id = ? AND is_training_site = ?", [$this->id, true]);
            foreach ($rawQueryTrainingSites as $row) {
                $sites[] = ["id" => $row->site_id, "name" => Site::find($row->site_id)->name];
            }



            if ($type !== null) {
                $includeChildren =  $this->findLinkedObject($type->type, $type->module_id, $type->block_id, $type->skill_id, $type->certification_id);
            }
        }


        return [
            'id' => $this->id,
            'title' => $this->title,
            'status' => $this->status,
            'is_custom' => $this->is_custom,
            'internal_code' => $this->internal_code,
            'external_code' => $this->external_code,
            'type' => $type !== null ? $type->type : (isset($this->element->type) ? $this->element->type : null),
            'is_long_formation' => $this->is_long_formation,
            'public_type' => $publicTypes,
            'accreditation_month_duration' => $this->accreditation_month_duration,
            'short_title' => $this->short_title,
            'domain' => $domain,
            'subdomain' => $subDomain,
            'sites' => $sites,
            'level' => $this->level,
            'level_description' => $this->level_description,
            'multisites_constraints' => $this->multisites_constraints,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'hours_duration' => (!isset($this->hours_duration)) || ($this->hours_duration == null && $type !== null) ? round($helperController->findDurationByType($type, $type->type), 1) : (float) round($this->hours_duration, 1),
            'fields' => $this->includeChildren ? $this->getFieldsWithTitles() : null,
            'link_object' => $this->includeChildren ? $includeChildren : null,
            'created_by' => new UserResource(User::find($this->created_by)),
            "certif_type" => $this->certification_type !== null ?  $this->certification_type : null
        ];
    }
}
