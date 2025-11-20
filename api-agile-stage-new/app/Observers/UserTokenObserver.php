<?php

namespace App\Observers;

class UserTokenObserver
{
    public function creating($model): void
    {
        $model->token_login = uuid_create();
    }
}
