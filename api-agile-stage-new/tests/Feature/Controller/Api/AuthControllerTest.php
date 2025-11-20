<?php

namespace Controller\Api;

use App\Enums\TokenAbility;
use App\Models\User;
use App\Models\UserToken;
use Illuminate\Testing\TestResponse;
use Tests\TestCase;

class AuthControllerTest extends TestCase
{
    public function testOtpRoute(): void
    {
        $this->otp();
    }

    public function testOtpRouteWithWrongEmail(): void
    {
        $response = $this->postJson('/api/auth/otp', ['email' => 'unknown@email.com']);

        $response->assertStatus(404);
    }

    public function testLoginRoute(): void
    {
        $this->login();
    }

    public function testLoginRouteWithWrongOtp(): void
    {
        $email = User::first()->email;

        $this->otp($email);

        $response = $this->postJson(
            '/api/auth/login',
            [
                'email' => $email,
                'otp' => '0000'
            ]
        );

        $response->assertStatus(422);
    }

    public function testLoginRouteWithWrongEmail(): void
    {
        $email = User::first()->email;

        $this->otp($email);
        $userToken = User::first()->userToken;

        $response = $this->postJson(
            '/api/auth/login',
            [
                'email' => 'wrong-email@test.com',
                'otp' => $userToken->otp
            ]
        );

        $response->assertStatus(422);
    }

    public function testLoginRouteWithWrongToken(): void
    {
        $email = User::first()->email;

        $otpResponse = $this->otp($email);
        $userToken = User::first()->userToken;

        $response = $this->postJson(
            '/api/auth/login',
            [
                'email' => $email,
                'otp' => $userToken->otp,
                'token' => $otpResponse->json('token') . 'test'
            ]
        );

        $response->assertStatus(401);
    }

    public function testLoginRouteWithExpiredOtp(): void
    {
        $email = User::first()->email;

        $otpResponse = $this->otp($email);
        $userToken = User::first()->userToken;

        $userToken->update(['expires_at' => now()->subMinute()]);

        $response = $this->postJson(
            '/api/auth/login',
            [
                'email' => $email,
                'otp' => $userToken->otp,
                'token' => $otpResponse->json('token')
            ]
        );

        $response->assertStatus(401);
    }

    public function testRefreshTokenRoute()
    {
        $response = $this->login();
        $oldAccessToken = $response->json('token');

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $response->json('refresh_token')
        ])->getJson(
        '/api/auth/refresh-token',
        );

        $response->assertStatus(200);
        $response->assertJsonStructure(['message', 'token']);

        $this->assertNotEquals($oldAccessToken, $response->json('token'));
    }

    public function testRefreshTokenRouteWithWrongToken()
    {
        $response = $this->login();

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $response->json('refresh_token') . 'test'
        ])->getJson(
            '/api/auth/refresh-token',
        );

        $response->assertStatus(401);
    }

    public function testRefreshTokenRouteWithExpiredToken()
    {
        $response = $this->login();

        $userToken = User::first()
            ->tokens()
            ->where('abilities', '["' .TokenAbility::ISSUE_ACCESS_TOKEN->value . '"]')
            ->first();

        $userToken->update(['expires_at' => now()->subMinute()]);

        $response = $this->withHeaders([
            'Authorization' => 'Bearer ' . $response->json('refresh_token')
        ])->getJson(
            '/api/auth/refresh-token',
        );

        $response->assertStatus(401);
    }
}
