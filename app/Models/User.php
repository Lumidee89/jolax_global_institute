<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;
use Spatie\Permission\Traits\HasRoles;

#[Fillable([
    'name', 'email', 'password', 'headline', 'bio', 'institution', 'timezone', 'locale', 'expertise', 'is_public_faculty',
    'referral_code', 'referred_by_user_id',
])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable, HasRoles;

    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
            'is_active' => 'boolean',
            'expertise' => 'array',
            'is_public_faculty' => 'boolean',
            'wallet_balance' => 'decimal:2',
        ];
    }

    protected static function booted(): void
    {
        static::creating(function (User $user) {
            $user->referral_code ??= self::generateUniqueReferralCode();
        });
    }

    public static function generateUniqueReferralCode(): string
    {
        do {
            $code = Str::upper(Str::random(8));
        } while (self::where('referral_code', $code)->exists());

        return $code;
    }

    public function coursesTaught(): HasMany
    {
        return $this->hasMany(Course::class, 'instructor_id');
    }

    public function subscriptions(): HasMany
    {
        return $this->hasMany(Subscription::class);
    }

    public function hasActiveSubscription(): bool
    {
        return $this->subscriptions()->where('current_period_end', '>', now())->exists();
    }

    public function referredUsers(): HasMany
    {
        return $this->hasMany(self::class, 'referred_by_user_id');
    }

    public function referralRewardsEarned(): HasMany
    {
        return $this->hasMany(ReferralReward::class, 'referrer_user_id');
    }

    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function certificates()
    {
        return $this->hasManyThrough(Certificate::class, Enrollment::class);
    }

    public function appointmentServices(): HasMany
    {
        return $this->hasMany(AppointmentService::class, 'faculty_id');
    }

    public function posts(): HasMany
    {
        return $this->hasMany(Post::class, 'author_id');
    }

    /**
     * Where this staff member should land after login, based on their highest-priority role.
     */
    public function homeRoute(): string
    {
        return match (true) {
            $this->hasRole('Super Administrator') => 'admin.dashboard',
            $this->hasRole('Academic Administrator') => 'admin.dashboard',
            $this->hasRole('Finance Officer') => 'admin.dashboard',
            $this->hasRole('Support Officer') => 'admin.dashboard',
            $this->hasRole('Assessor') => 'admin.grading.index',
            $this->hasRole('Instructor') => 'instructor.dashboard',
            default => 'dashboard',
        };
    }
}
