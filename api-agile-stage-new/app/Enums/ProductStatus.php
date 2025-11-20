<?php

namespace App\Enums;

enum ProductStatus: string {
    case brouillon = 'brouillon';
    case en_cours = 'en_cours';
    case valide = 'valide';
    case publie = 'publie';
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
            self::en_cours->value => 'en_cours',
            self::valide->value => 'valide',
            self::publie->value => 'publie',
            self::archive->value => 'archive',
        ];
    }
}