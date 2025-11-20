<?php

namespace App\Http\Requests\User;

use App\Http\Requests\AuthenticatedRequest;

class StoreUserPostRequest extends AuthenticatedRequest
{
    public function rules(): array
    {
        return [
            '*' => 'prohibited',
            'first_name' => 'required|min:1|max:255',
            'last_name' => 'required|min:1|max:255',
            'email' => 'required|email',
        ];
    }

    public function attributes(): array
    {
        return [
            'first_name' => 'Prénom',
            'last_name' => 'Nom',
            'email' => 'E-mail',
        ];
    }
}
