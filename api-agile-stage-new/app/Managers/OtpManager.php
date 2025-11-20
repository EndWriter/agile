<?php

namespace App\Managers;

use App\Models\User;
use App\Models\UserToken;

class OtpManager
{
    public static function generateOtp(): int
    {
        return rand(1000, 9999);
    }

    public static function generate(User $user): UserToken
    {
        /** Delete existing token */
        $user->userToken()->delete();

        $otp = self::generateOtp();

        return $user->userToken()->create([
            'otp' => $otp,
            'expires_at' => now()->addMinutes(config('app.otp.expires')),
        ]);
    }
}
