<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\ResourceCollection;

class ProductWithCommercialsCollection extends CustomCollection
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
       return $this->collection->map(function ($product) {
        $commercialChapters = null;
            if ($this->includeChildren) {
                // Format the commercial chapters and add it an array
                $commercialChapters = $product->commercial_chapters->map(function ($commercialChapter, $index) {
                    $pages = json_decode($commercialChapter->json)->pages;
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
            }
            return ["product" => new ProductRessource($product, $this->includeChildren), "commercial_chapters" => $commercialChapters];
        })->toArray();
    }
}
