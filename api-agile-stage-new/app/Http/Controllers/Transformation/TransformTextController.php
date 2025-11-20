<?php

namespace App\Http\Controllers\Transformation;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class TransformTextController extends Controller
{
    public function findTypeOf(string $type = null, bool $towardDatabase, bool $plurial): string
    {
        if ($type === null || $type === '') {
            return "";
        }

        $type = strtolower($type);

        if ($towardDatabase) {
            switch ($type) {
                case 'module':
                case 'modules':
                    return $plurial ? "modules" : "module";
                case 'competence':
                case 'competences':
                case 'compétences':
                case 'skills':
                case 'skill':
                    return $plurial ? "skills" : "skill";
                case 'bloc':
                case 'blocs':
                case 'block':
                case 'blocks':
                    return $plurial ? "blocks" : "block";
                case 'certification':
                case 'certifications':
                    return $plurial ? "certifications" : "certification";
                case 'produit':
                case 'produits':
                    return $plurial ? "products" : "product";
                case 'programme':
                case 'programmes':
                    return $plurial ? "programs" : "program";
            }
        } else {
            switch ($type) {
                case 'module':
                case 'modules':
                    return $plurial ? "modules" : "module";
                case 'skill':
                case 'skills':
                    return $plurial ? "competences" : "competence";
                case 'block':
                case 'blocks':
                    return $plurial ? "blocs" : "bloc";
                case 'certification':
                case 'certifications':
                    return $plurial ? "certifications" : "certification";
                case 'product':
                case 'products':
                    return $plurial ? "produits" : "produit";
                case 'program':
                case 'programs':
                    return $plurial ? "programmes" : "programme";
            }
        }

        if ($type === 'produit-search') {
            return "products";
        }

        return $type;
    }
}
