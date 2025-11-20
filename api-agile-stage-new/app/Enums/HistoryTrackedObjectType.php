<?php

namespace App\Enums;

enum HistoryTrackedObjectType: string
{
    case MODULE = 'module';
    case SKILL = 'skill';
    case BLOCK = 'block';
    case CERTIFICATION = 'certification';
    case PRODUCT = 'product';
    case FORMATION = 'formation';
    case COMMERCIAL_CHAPTER = 'commercial chapter';
    case CONTRACTUAL_CHAPTER = 'contractual chapter';
    case PROGRAM = 'program';
    case DOMAIN = 'domain';

    /**
     * Retrieve a map of enum keys and values.
     *
     * @return array
     */
    public static function map(): array
    {
        return [
            self::MODULE->value => 'module',
            self::SKILL->value => 'skill',
            self::BLOCK->value => 'block',
            self::CERTIFICATION->value => 'certification',
            self::PRODUCT->value => 'product',
            self::FORMATION->value => 'formation',
            self::CONTRACTUAL_CHAPTER->value => 'contractual chapter',
            self::PROGRAM->value => 'program',
            self::DOMAIN->value => 'domain',
        ];
    }
}
