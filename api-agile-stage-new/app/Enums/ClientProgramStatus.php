<?php

namespace App\Enums;

enum ClientProgramStatus: string {
    case NOT_SENT = 'Not sent';
    case SENT = 'Sent';
    case SIGNED = 'Signed';
    case DECLINED = 'Declined';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map() : array
    {
        return [
            self::NOT_SENT->value => 'Not sent',
            self::SENT->value => 'Sent',
            self::SIGNED->value => 'Signed',
            self::DECLINED->value => 'Declined',
        ];
    }
}