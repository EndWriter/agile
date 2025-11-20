<?php

namespace Tests;

use App\Models\User;
use App\Models\UserToken;
use Illuminate\Foundation\Testing\TestCase as BaseTestCase;
use Illuminate\Support\Facades\Mail;
use Faker\Factory as Faker;
use Illuminate\Testing\TestResponse;

abstract class TestCase extends BaseTestCase
{
    use CreatesApplication;

    protected \Faker\Generator $faker;

    public function setUp(): void
    {
        parent::setUp();
        $this->faker = Faker::create('fr_FR');
        Mail::fake();
        $this->artisan('migrate:fresh'); // create database
        $this->artisan('db:seed'); // seed database
    }

    protected function otp($email = '', $withAssert = true): TestResponse
    {
        if (empty($email)) {
            $email = User::first()->email;
        }

        $response = $this->postJson('/api/auth/otp', ['email' => $email]);

        if ($withAssert) {
            $response->assertStatus(200);
            $response->assertJsonStructure(['status', 'message', 'token']);
            $this->assertEquals(1, UserToken::count());
        }

        return $response;
    }

    protected function login(string $email = '', bool $withAssert = true): TestResponse
    {
        if (empty($email)) {
            $email = User::first()->email;
        }

        $otpResponse = $this->otp($email, $withAssert);

        $userToken = User::where('email', $email)->first()->userToken;

        $response = $this->postJson(
            '/api/auth/login',
            [
                'email' => $email,
                'otp' => $userToken->otp,
                'token' => $otpResponse->json('token')
            ]
        );

        if ($withAssert) {
            $response->assertStatus(200);
            $response->assertJsonStructure(['user', 'token', 'refresh_token']);
        }

        return $response;
    }
}
