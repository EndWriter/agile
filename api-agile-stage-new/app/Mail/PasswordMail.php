<?php

namespace App\Mail;

use App\Models\User;

class PasswordMail extends AbstractMail
{
    public User $user;
    protected $pass;

    /**
     * Create a new message instance.
     */
    public function __construct(User $user, string $pass)
    {
        $this->user = $user;
        $this->pass = $pass;
    }

    public function build(): AbstractMail
    {
        return $this->init(
            'Identifiants de connexion agile',
            'password.model'
        )->with([
            'firstname' => $this->user->first_name,
            'lastname' => $this->user->last_name,
            'email' => $this->user->email,
            'password' => $this->pass
        ]);
    }
}
