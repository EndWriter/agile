<?php

namespace App\Helpers;

class PhpHelper
{
    public static function getType(): string
    {
        $interface = php_sapi_name();

        return match ($interface) {
            'cli' => 'cli',
            'cli-server', 'fpm-fcgi' => 'www',
            default => $interface,
        };

    }

}
