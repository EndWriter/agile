<?php

namespace App\Mail;

use App\Models\User;

class SupportMail extends AbstractMail
{
    public User $user;
    public string $text;
    public string $title;

    /**
     * Create a new message instance.
     */
    public function __construct(User $user, string $text, string $title)
    {
        $this->user = $user;
        $this->text = $text;
        $this->title = $title;
    }

    public function build(): AbstractMail
    {
        return $this->init(
            'Demande de modification',
            'signals.model'
        )->with([
            'firstname' => $this->user->first_name,
            'lastname' => $this->user->last_name,
            'text' => $this->text,
            'title' => $this->title
        ]);
    }

}
