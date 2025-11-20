<?php

namespace App\Http\Resources;

use App\Models\Block;
use App\Models\Certification;
use App\Models\CommercialChapter;
use App\Models\Formation;
use App\Models\Module;
use App\Models\Product;
use App\Models\Program;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class HistoryCollection extends CustomCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {

        // Check if the collection is empty
        if ($this->collection->isEmpty()) {
            return [
                'data' => [],
                "object" => null
            ];
        }
        $objectId = $this[0]->object_id;
        $objectType = $this[0]->object_type;
        switch ($objectType) {
            case 'module':
                $object = Module::find($objectId);
                break;
            case 'skill':
                $object = Skill::find($objectId);
                break;
            case 'block':
                $object = Block::find($objectId);
                break;
            case 'certification':
                $object = Certification::find($objectId);
                break;
            case 'product':
                $object = Product::find($objectId);
                break;
            case 'program':
                $object = Program::find($objectId);
                break;
            case 'commercial chapter':
                $object = CommercialChapter::find($objectId);
                break;
            case 'formation':
                $object = Formation::find($objectId);
                break;
            default:
                $object = null;
                break;
        }


        return [
            'data' => $this->collection->map(function ($history) {
                return new HistoryRessource($history, $this->includeChildren);
            }),
            "object" => $object
        ];
    }
}
