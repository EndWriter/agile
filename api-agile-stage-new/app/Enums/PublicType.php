<?php

namespace App\Enums;

enum PublicType: string {
    case FI = 'FI';
    case FC = 'FC';
    case DE = 'DE';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::FI->value => 'FI',
            self::FC->value => 'FC',
            self::DE->value => 'DE',
        ];
    }
}