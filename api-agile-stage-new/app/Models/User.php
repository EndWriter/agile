<?php

namespace App\Models;

use App\Observers\UserObserver;
use App\Traits\SearchableTrait;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Notifications\Notifiable;
use Laravel\Sanctum\HasApiTokens;

/**
 * Class User
 *
 * @OA\Schema(
 *    schema="User",
 *    required={"first_name", "last_name", "email"},
 *    @OA\Property(property="id", type="integer", readOnly=true, example=1),
 *    @OA\Property(property="first_name", type="string", example="John"),
 *    @OA\Property(property="last_name", type="string", example="Doe"),
 *    @OA\Property(property="email", type="string", format="email", example="john.doe@example.com"),
 *    @OA\Property(property="email_verified_at", type="string", format="date-time", nullable=true, example="2023-10-03T10:15:30Z"),
 *    @OA\Property(property="created_at", type="string", format="date-time", readOnly=true, example="2023-10-01T08:45:00Z"),
 *    @OA\Property(property="updated_at", type="string", format="date-time", readOnly=true, example="2023-10-02T10:15:30Z")
 * )
 *
 * @package App\Models
 *
 * @property int $id
 * @property string $first_name
 * @property string $last_name
 * @property string $email
 * @property Carbon|null $email_verified_at
 * @property Carbon $created_at
 * @property Carbon $updated_at
 */
class User extends Authenticatable
{
    use HasFactory, Notifiable, HasApiTokens, SoftDeletes, SearchableTrait;

    /**
     * The attributes that are mass assignable.
     *
     * @var array<int, string>
     */
    protected $fillable = [
        'first_name',
        'last_name',
        'email_verified_at',
        'email',
        "password"
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
        ];
    }

    public static function boot(): void
    {
        parent::boot();

        static::observe(UserObserver::class);
    }

    public function userToken(): HasOne
    {
        return $this->hasOne(UserToken::class);
    }

    public function getFullNameAttribute(): string
    {
        return $this->first_name . ' ' . $this->last_name;
    }

    public function rights() {
        return $this->hasMany(UserRight::class, 'user_id');
    }

    // Find if an user can perform a designed action 
    public function hasRights(string $action_level, string $action_type) {
        $hasRight = false;
        $rights = $this->rights;
        foreach ($rights as $right) {
            if ($right->right == $action_type) {
                if ($action_level == "READ" && $right->right_level == "EDIT") {
                    $hasRight = true;
                    return $hasRight;
                } else {
                    $hasRight = $action_level == $right->right_level;
                    return $hasRight;
                }
            }
        }
    }
}
