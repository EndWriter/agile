<?php

namespace App\Enums;

enum ContentOrigin: string {
    case RNCP = 'RNCP';
    case RS = 'RS';
    case LOCAL = 'Local';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::RNCP->value => 'RNCP',
            self::RS->value => 'RS',
            self::LOCAL->value => 'Local',
        ];
    }
}