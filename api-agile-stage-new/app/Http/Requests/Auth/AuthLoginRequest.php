<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\AbstractRequest;

class AuthLoginRequest extends AbstractRequest
{
    public function rules(): array
    {
        return [
            '*' => 'prohibited',
            'email' => 'required|email',
            'token' => 'required',
            'otp' => 'required',
        ];
    }

    public function attributes(): array
    {
        return [
            'email' => 'E-mail',
            'token' => 'Token',
            'otp' => 'Code de vérification',
        ];
    }
}
