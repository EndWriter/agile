<?php

namespace App\Enums;

enum ProgramFieldType: string {
    
    case FREE_CONTENT = 'FreeContent';
    case MODULE_FIELD = 'Module field';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::FREE_CONTENT->value => 'Free content',
            self::MODULE_FIELD->value => 'Module field',
        ];
    }
}