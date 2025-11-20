<?php

namespace App\Enums;

enum ProgramChapterType: string {
    case FRONT_COVER = 'Front cover';
    case SUMMARY = 'Summary';
    case DURATION_SUMMARY = 'Duration summary';
    case FREE_PAGE_1 = 'Free page 1';
    case FREE_PAGE_2 = 'Free page 2';
    case FREE_PAGE_3 = 'Free page 3';
    case COMMERCIAL = "Commercial";
    case CONTRACTUAL = "Contractual";
    case PRODUCT_DESCRIPTION = 'Product description';
    case STAGE = 'Stage';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::FRONT_COVER->value => 'Front cover',
            self::SUMMARY->value => 'Summary',
            self::DURATION_SUMMARY->value => 'Duration summary',
            self::FREE_PAGE_1->value => 'Free page 1',
            self::FREE_PAGE_2->value => 'Free page 2',
            self::FREE_PAGE_3->value => 'Free page 3',
            self::COMMERCIAL->value => 'Commercial',
            self::CONTRACTUAL->value => 'Contractual',
            self::STAGE->value => 'Stage',
            self::PRODUCT_DESCRIPTION->value => 'Product description',
        ];
    }
}