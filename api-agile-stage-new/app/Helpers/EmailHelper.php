<?php

namespace App\Helpers;

use Illuminate\Mail\Mailable;
use Illuminate\Mail\SentMessage;
use Illuminate\Support\Facades\Mail;

class EmailHelper
{
    public static function send(Mailable $mail, $to, $others = []): ?SentMessage
    {
        $mailer = Mail::to($to);

        $cc = @$others['cc'] ?? null;
        if ($cc) {
            $mailer->cc($cc);
        }

        return $mailer->send($mail);
    }

}
