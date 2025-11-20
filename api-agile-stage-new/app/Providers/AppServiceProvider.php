<?php

namespace App\Providers;

use App\Helpers\PhpHelper;
use App\Models\UserToken;
use Illuminate\Support\Facades\App;
use Illuminate\Support\ServiceProvider;
use Laravel\Sanctum\Sanctum;
class AppServiceProvider extends ServiceProvider
{
    const CONFIG_DAILY_LOG_PATH = 'logging.channels.daily.path';

    /**
     * Register any application services.
     */
    public function register(): void
    {
        // www or cli execution
        $type = PhpHelper::getType();

        //overide log path by execution type
        app('config')->set(
            self::CONFIG_DAILY_LOG_PATH,
            self::getLogPath($type)
        );
    }

    public static function getLogPath($type): string
    {
        $path = app('config')->get(self::CONFIG_DAILY_LOG_PATH);

        // remove existing _www or _cli from log path
        $path = str_replace(['_www.log', '_cli.log'], '.log', $path);

        // add _www or _cli to log path
        return str_replace('.log', "_{$type}.log", $path);
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        App::setLocale('fr');

        //
    }
}
