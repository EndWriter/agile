<?php

namespace App\Enums;

enum ProgramFieldGroupeType: string {
    
    case FREE_GROUP = 'FreeGroup';
    case MODULE_DESCRIPTION = 'ModuleDescription';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::FREE_GROUP->value => 'Free group',
            self::MODULE_DESCRIPTION->value => 'Module description',
        ];
    }
}