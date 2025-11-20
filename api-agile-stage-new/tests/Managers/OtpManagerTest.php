<?php

namespace Managers;

use App\Managers\OtpManager;
use App\Models\User;
use App\Models\UserToken;
use Tests\TestCase;

class OtpManagerTest extends TestCase
{
    private function generate(?User $user = null): UserToken
    {
        $user = empty($user) ? User::first() : $user;
        return OtpManager::generate($user);
    }

    public function testGenerate(): void
    {
        $user = User::first();
        $userToken = $this->generate($user);

        $this->assertDatabaseHas('user_tokens', [
            'id' => $userToken->id,
            'user_id' => $user->id,
            'otp' => $userToken->otp,
            'expires_at' => $userToken->expires_at,
        ]);
    }

    public function testPruneExpired(): void
    {
        /** Generate an otp */
        $userToken = $this->generate();

        /** Assert that the token was created */
        $this->assertEquals(1, UserToken::count());

        /** Set the expiry date to the past */
        $userToken->update(['expires_at' => now()->subMinute()]);

        $this->artisan('otp:prune-expired')->assertExitCode(0);

        /** Assert that the token was pruned */
        $this->assertEquals(0, UserToken::count());
    }
}
