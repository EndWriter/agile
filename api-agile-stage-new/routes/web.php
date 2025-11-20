<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestController;



Route::get('/error', function () {
    throw new Exception('This is an error!');
});

Route::get('/debug-sentry', function () {
    throw new Exception('My first Sentry error!');
});

Route::get('/test', [TestController::class, 'index']);
