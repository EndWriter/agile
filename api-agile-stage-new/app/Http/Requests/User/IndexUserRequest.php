<?php

namespace App\Http\Requests\User;

use App\Http\Requests\AuthenticatedRequest;

class IndexUserRequest extends AuthenticatedRequest
{
    public function rules(): array
    {
        return [
            '*' => 'prohibited',
            'page' => 'nullable|integer|min:1',
            'limit' => 'nullable|integer|min:1',
            'search' => 'nullable|string',
        ];
    }

    public function attributes(): array
    {
        return [
            'page' => 'Page',
            'limit' => 'Nombre d\'éléments par page',
            'search' => 'Recherche',
        ];
    }
}
