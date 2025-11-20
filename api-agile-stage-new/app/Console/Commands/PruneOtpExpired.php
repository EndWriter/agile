<?php

namespace App\Console\Commands;

use App\Models\UserToken;
use Illuminate\Console\Command;
use Symfony\Component\Console\Attribute\AsCommand;

#[AsCommand(name: 'otp:prune-expired')]
class PruneOtpExpired extends Command
{
    /**
     * The console command name.
     *
     * @var string
     */
    protected $signature = 'otp:prune-expired';

    /**
     * The console command description.
     *
     * @var string
     */
    protected $description = 'Prune expired OTPs';

    /**
     * Execute the console command.
     *
     * @return void
     */
    public function handle(): void
    {
        UserToken::expired()->delete();
    }
}
