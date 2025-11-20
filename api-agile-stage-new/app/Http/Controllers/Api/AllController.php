<?php

namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;


use App\Http\Resources\AllCollection;
use App\Http\Resources\BlockCollection;
use App\Http\Resources\CertificationCollection;
use App\Http\Resources\ModuleCollection;
use App\Http\Resources\ModuleRessource;
use App\Http\Resources\SkillCollection;
use App\Models\All;
use App\Models\Block;
use App\Models\Certification;
use App\Models\Module;
use App\Models\Skill;
use Illuminate\Http\Request;

class AllController extends Controller
{
    public function getAll(int $page)
    {
        $perPage = 20; 

        $modules = Module::where('status', 'valide')->paginate($perPage, ['*'], 'page', $page);
        $skills = Skill::where('status', 'valide')->paginate($perPage, ['*'], 'page', $page);
        $blocks = Block::where('status', 'valide')->paginate($perPage, ['*'], 'page', $page);
        $certifications = Certification::where('status', 'valide')->paginate($perPage, ['*'], 'page', $page);
        
        $higherMaxPages = max(
            $modules->lastPage(),
            $skills->lastPage(),
            $blocks->lastPage(),
            $certifications->lastPage()
        );
        
        
        return response()->json(
            [
                'status' => 200,
                'message' => 'request validated',
                'max_pages' => $higherMaxPages,
                'content' => [new ModuleCollection($modules, false), new SkillCollection($skills, false), new BlockCollection($blocks, false), new CertificationCollection($certifications, false)]
            ]
        );
    }

}
