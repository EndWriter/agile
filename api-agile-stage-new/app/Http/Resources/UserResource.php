<?php

namespace App\Http\Resources;

use App\Enums\RightType;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UserResource extends CustomJsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        if ($this->includeChildren) {
            $ordererRights = [];
            $sortedOrder = ["CONTENT",  "PRODUCT", "OFFER", "COMMERCIAL", "DEVIS", "ADMIN", "EXPORT"];
            $rightsToArray = $this->rights->toArray();
            foreach (RightType::map() as $rightKey => $rightType) {
                $key = array_filter($rightsToArray, function ($item) use ($rightType) {
                    return $item['right'] == $rightType;
                });
                if (count($key) ==  0) {
                    $rightsToArray[] = ["right" => $rightType, 'right_level' => null];
                }
            }

            $key = 0;
            foreach ($rightsToArray as $right) {
                $index = array_search($right['right'], $sortedOrder);
                $ordererRights[$index] = $right;
                $key++;
            }
            ksort($ordererRights);
            return [
                'id' => $this->id,
                'first_name' => $this->first_name,
                'last_name' => $this->last_name,
                'email' => $this->email,
                'phone' => $this->phone,
                'email_verified_at' => $this->email_verified_at,
                'created_at' => $this->created_at,
                'updated_at' => $this->updated_at,
                'deleted_at' => $this->deleted_at,
                'rights' => $ordererRights,
            ];
        } else {
            return [
                'id' => $this->id,
                'first_name' => $this->first_name,
                'last_name' => $this->last_name,
                'email' => $this->email,

                'deleted_at' => $this->deleted_at,
            ];
        }
    }
}
