<?php

namespace App\Models;

use App\Observers\UserTokenObserver;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

/**
 * Class UserToken
 *
 * @package App\Models
 *
 * @property int $id
 * @property int $user_id
 * @property string $otp
 * @property string $token_login
 * @property Carbon|null $expires_at
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
class UserToken extends Model
{
    protected $fillable = [
        'user_id',
        'otp',
        'token_login',
        'expires_at',
    ];

    protected $casts = [
        'expires_at' => 'datetime',
    ];

    public static function boot(): void
    {
        parent::boot();

        static::observe(UserTokenObserver::class);
    }

    /**
     * Scope a query to only include active tokens.
     */
    public function scopeActive($query)
    {
        return $query->where('expires_at', '>', now());
    }

    public function scopeExpired($query)
    {
        return $query->where('expires_at', '<', now());
    }

    /**
     * @return BelongsTo
     */
    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}
