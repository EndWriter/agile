<?php

namespace App\Enums;

enum ProductType: string {
    case CERTIFICATION = 'CERTIFICATION';
    case BLOCK = 'BLOCK';
    case SKILL = 'SKILL';
    case MODULE = 'MODULE';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::CERTIFICATION->value => 'CERTIFICATION',
            self::BLOCK->value => 'BLOCK',
            self::SKILL->value => 'SKILL',
            self::MODULE->value => 'MODULE',
        ];
    }
}