<?php

namespace App\Observers;

use App\Models\User;

class UserObserver
{
    public function updating(User $model): void
    {
        if ($model->isDirty('email')) {
            $model->email_verified_at = null;
        }
    }

    public function deleted(User $model): void
    {
        $model->userToken()->delete();
        $model->tokens()->delete();
    }
}
