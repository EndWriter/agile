<?php

namespace Services;

use App\Mail\Auth\OtpMail;
use App\Models\User;
use App\Services\OtpService;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class OtpServiceTest extends TestCase
{
    public function testSendOtp(): void
    {
        $user = User::first();
        $token = (new OtpService)->sendOtp($user);

        $this->assertDatabaseHas('user_tokens', [
            'user_id' => $user->id,
            'token_login' => $token,
        ]);

        /** Asserting mail was send */
        Mail::assertSent(OtpMail::class, function ($mail) use ($user) {
            return $mail->hasTo($user->email);
        });
    }
}
