<?php

namespace App\Enums;

enum RightLevel: string {
    case READ = 'READ';
    case EDIT = 'EDIT';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::READ->value => 'READ',
            self::EDIT->value => 'EDIT',
        ];
    }
}