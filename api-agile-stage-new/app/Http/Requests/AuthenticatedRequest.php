<?php

namespace App\Http\Requests;

class AuthenticatedRequest extends AbstractRequest
{
    public function authorize(): bool
    {
        return auth()->check();
    }
}
