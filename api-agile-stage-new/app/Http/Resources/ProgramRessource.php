<?php

namespace App\Http\Resources;

use App\Models\CommercialOffer;
use App\Models\Domain;
use App\Models\Image;
use App\Models\ProgramChapter;
use App\Models\ProgramSection;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ProgramRessource extends CustomJsonResource
{
    /**
     * Transform the resource collection into an array.
     *
     * @return array<int|string, mixed>
     */
    public function toArray(Request $request): array
    {
        $sections = [];
        if ($this->includeChildren) {
            for ($i = 1; $i <= 6; $i++) {
                $section = ProgramSection::find($i);
                if ($section) {
                    $chapters = ProgramChapter::where([
                        ['program_id', '=', $this->id],
                        ['section_id', '=', $i],
                    ])->orderBy("section_order")->get();

                    foreach ($chapters as $chapter) {
                        if ($chapter->type == "Commercial") {
                            // Decode the JSON of pages
                            $json = json_decode($chapter->json, true);

                            // Iterate through pages and replace image id by actual images
                            foreach ($json as $pageIndex => $page) {
                                foreach ($page as $key => $item) {
                                    if (str_contains($key, 'image_source')) {
                                        if (is_int($item)) {
                                            $image = Image::find($item);
                                            if ($image) {
                                                // Convert image binary data to base64, ensure the data is a string first
                                                $imageData = is_resource($image->image_data)
                                                    ? stream_get_contents($image->image_data)
                                                    : $image->image_data;
                                                $html_data = htmlspecialchars($imageData);
                                                // Convert to base64
                                                $json[$pageIndex][$key] = $html_data;
                                            }
                                        }
                                    }
                                }
                            }
                            // Assign the modified pages back to the commercial chapter
                            $chapter->json = $json;
                        } else if ($chapter->type == "Free page 1" || $chapter->type == "Free page 2" || $chapter->type == "Free page 3") {
                            // Decode the JSON of pages
                            $page = json_decode($chapter->json, true);
                            foreach ($page as $key => $item) {
                                if (str_contains($key, 'image_source')) {
                                    if (is_int($item)) {
                                        $image = Image::find($item);
                                        if ($image) {
                                            // Convert image binary data to base64, ensure the data is a string first
                                            $imageData = is_resource($image->image_data)
                                                ? stream_get_contents($image->image_data)
                                                : $image->image_data;
                                            $html_data = htmlspecialchars($imageData);
                                            // Convert to base64
                                            $page[$key] = $html_data;
                                        }
                                    }
                                }
                            }
                            // Assign the modified page back to the commercial chapter
                            $chapter->json = $page;
                        } else {

                            $chapter->json = json_decode($chapter->json, true);
                        }
                    }
                    $sections[$i] = [
                        'section' => $section,
                        'chapters' => $chapters,
                    ];
                }
            }
        }

        $domain = "";
        if (isset(Domain::find($this->domain_id)->name)) {
            $domain = Domain::find($this->domain_id)->name;
        } else {
            $domain = null;
        }

        $commercial_offer = "";
        if (isset(CommercialOffer::find($this->offer_id)->client)) {
            $commercial_offer = CommercialOffer::find($this->offer_id)->client;
        } else {
            $commercial_offer = null;
        }

        return [
            'id' => $this->id,
            'title' => $this->title,
            'pdf_title' => $this->pdf_title,
            'owner' => User::find($this->owner_id),
            'status' => $this->status,
            'public_type' => $this->public,
            'domain' => $domain,
            'offer' => $commercial_offer,
            'clientwise_status' => $this->clientwise_status,
            'sections' => $sections,
            'internal_code' => $this->internal_code,
            'last_modif' => $this->updated_at !== null ? $this->updated_at : $this->created_at,
            'hours_duration' => (float) round($this->hours_duration, 1),
            'created_by' => new UserResource(User::find($this->created_by)),
        ];
    }
}
