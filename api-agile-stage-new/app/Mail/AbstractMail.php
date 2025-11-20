<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

abstract class AbstractMail extends Mailable
{
    use Queueable, SerializesModels;

    protected function init($subject, $view): self
    {
        $from = config('mail.from.address');
        $name = config('mail.from.name');

        return $this->from($from, $name)
            ->subject($subject)
            ->view('emails.' . $view)
            ->with([ // common view datas
                'header_logo' => asset('images/agile.svg'),
                'app_name' => config('app.name'),
                'colors' => [
                    'border-top' => '#AB0912',
                    'logo-banner-bg' => '#30374F',
                    'title' => '#242C43',
                    'button-bg' => '#242C43',
                    'button-txt' => '#ffffff',
                    'footer-bg' => '#30374F',
                ]
            ]);

    }

    public function subject($subject): self
    {
        $prefix = trim(config('mail.subject_prefix'));
        if ($prefix) {
            $subject = $prefix . ' ' . $subject;
        }

        return parent::subject($subject);
    }
}
