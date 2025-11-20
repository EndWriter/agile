<?php

namespace App\Enums;

enum ProgramStatus: string {
    case brouillon = 'brouillon';
    case READY = 'valide';
    case archive = 'archive';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::brouillon->value => 'brouillon',
            self::READY->value => 'valide',
            self::archive->value => 'archive',
        ];
    }
}