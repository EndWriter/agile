<?php

namespace App\Services;

use App\Helpers\EmailHelper;
use App\Mail\Auth\OtpMail;
use App\Managers\OtpManager;
use App\Models\User;

class OtpService
{
    public function sendOtp(User $user): string
    {
        $userToken = OtpManager::generate($user);

        EmailHelper::send(new OtpMail($user, $userToken->otp), $user->email);

        return $userToken->token_login;
    }
}
