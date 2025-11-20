<?php

namespace App\Enums;

enum RightType: string {
    case CONTENT = 'CONTENT';
    case PRODUCT = 'PRODUCT';
    case OFFER = 'OFFER';
    case EXPORT = 'EXPORT';
    case ADMIN = 'ADMIN';
    case DEVIS = 'DEVIS';
    case COMMERCIAL = 'COMMERCIAL';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::CONTENT->value => 'CONTENT',
            self::PRODUCT->value => 'PRODUCT',
            self::OFFER->value => 'OFFER',
            self::EXPORT->value => 'EXPORT',
            self::COMMERCIAL->value => 'COMMERCIAL',
            self::DEVIS->value => 'DEVIS',
            self::ADMIN->value => 'ADMIN',
        ];
    }
}