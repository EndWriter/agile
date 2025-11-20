<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class GlobalConfigRessource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {

        $this->structure_logo = $this->structure_logo ? stream_get_contents($this->structure_logo) : null;
        $this->top_cover_image = $this->top_cover_image ?  stream_get_contents($this->top_cover_image) : null;
        $this->bottom_cover_image = $this->bottom_cover_image ?  stream_get_contents($this->bottom_cover_image) : null;

        return [
            "educational_engineering_mail" => $this->educational_engineering_mail,
            "sales_management_mail" => $this->sales_management_mail,
            "planing_department_mail" => $this->planing_department_mail,
            "administration_department_mail" => $this->administration_department_mail,
            "footer_line_1" => $this->footer_line_1,
            "footer_line_2" => $this->footer_line_2,
            "footer_line_3" => $this->footer_line_3,
            "footer_line_4" => $this->footer_line_4,
            "footer_line_5" => $this->footer_line_5,
            "structure_name" => $this->structure_name,
            "structure_logo" => $this->structure_logo,
            "top_cover_image" => $this->top_cover_image,
            "bottom_cover_image" => $this->bottom_cover_image,
        ];
    }
}
