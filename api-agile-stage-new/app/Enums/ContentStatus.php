<?php

namespace App\Enums;

enum ContentStatus: string {
    case en_cours = 'en_cours';
    case brouillon = 'brouillon';
    case valide = 'valide';
    case archive = 'archive';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::en_cours->value => 'en_cours',
            self::brouillon->value => 'brouillon',
            self::valide->value => 'valide',
            self::archive->value => 'archive',
        ];
    }
}