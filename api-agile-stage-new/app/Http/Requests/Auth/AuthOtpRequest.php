<?php

namespace App\Http\Requests\Auth;

use App\Http\Requests\AbstractRequest;

class AuthOtpRequest extends AbstractRequest
{
    public function rules(): array
    {
        return [
            '*' => 'prohibited',
            'email' => 'required|email',
        ];
    }

    public function attributes(): array
    {
        return [
            'email' => 'E-mail',
        ];
    }
}
