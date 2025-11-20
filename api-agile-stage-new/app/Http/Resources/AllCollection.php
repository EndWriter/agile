<?php

namespace App\Http\Resources;

use App\Models\Block;
use App\Models\Certification;
use App\Models\Module;
use App\Models\Skill;
use Illuminate\Http\Request;

class AllCollection extends CustomCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
        $modules = Module::where('status', 'valide')->get();
        $skills = Skill::where('status', 'valide')->get();
        $blocks = Block::where('status', 'valide')->get();
        $certifications = Certification::where('status', 'valide')->get();
        if (count($modules) == 0 && count($skills) == 0 && count($blocks) == 0 && count($certifications) == 0 ){
            return [];
        }
        return [new ModuleCollection($modules, false), new SkillCollection($skills, false), new BlockCollection($blocks, true), new CertificationCollection($certifications, false)];
    }
}
