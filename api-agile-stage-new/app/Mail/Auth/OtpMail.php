<?php

namespace App\Mail\Auth;

use App\Mail\AbstractMail;
use App\Models\User;

class OtpMail extends AbstractMail
{
    public User $user;

    public string $otp;

    public function __construct(User $user, string $otp)
    {
        $this->user = $user;
        $this->otp = $otp;
    }

    public function build(): AbstractMail
    {
        return $this->init(
            'Votre code de confirmation',
            'auth.login-otp-validation'
        )->with([
            'firstname' => $this->user->first_name,
            'lastname' => $this->user->last_name,
            'code' => $this->otp,
        ]);
    }

}
