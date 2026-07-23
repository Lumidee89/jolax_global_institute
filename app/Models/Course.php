<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasManyThrough;
use Illuminate\Support\Str;
use InvalidArgumentException;

#[Fillable([
    'code', 'slug', 'title', 'short_description', 'overview', 'learning_outcomes',
    'intended_participants', 'thematic_field_id', 'instructor_id', 'duration_text',
    'module_count', 'lesson_count', 'expected_hours', 'fee', 'currency', 'status',
    'delivery_mode', 'progression_mode', 'access_period_type', 'access_period_days',
    'pass_mark', 'max_attempts', 'featured', 'published_at',
])]
class Course extends Model
{
    public const TITLE_PREFIX = 'Professional Certificate in ';

    protected function casts(): array
    {
        return [
            'learning_outcomes' => 'array',
            'featured' => 'boolean',
            'published_at' => 'datetime',
            'fee' => 'decimal:2',
        ];
    }

    protected static function booted(): void
    {
        // Mandatory qualification naming rule (PRD §3.2): every course title must
        // read as "Professional Certificate in <Title>" everywhere in the system.
        // There is no separate marketing title — this is the single source of truth
        // used on the catalogue, checkout, dashboard, transcript, and certificate.
        static::saving(function (Course $course) {
            if (! str_starts_with($course->title, self::TITLE_PREFIX)) {
                throw new InvalidArgumentException(
                    'Course title must begin with "'.self::TITLE_PREFIX.'".'
                );
            }
        });
    }

    public function thematicField(): BelongsTo
    {
        return $this->belongsTo(ThematicField::class);
    }

    public function instructor(): BelongsTo
    {
        return $this->belongsTo(User::class, 'instructor_id');
    }

    public function modules(): HasMany
    {
        return $this->hasMany(CourseModule::class)->orderBy('order');
    }

    public function lessons(): HasManyThrough
    {
        return $this->hasManyThrough(Lesson::class, CourseModule::class);
    }

    public function assessments(): HasMany
    {
        return $this->hasMany(Assessment::class);
    }

    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function coupons(): HasMany
    {
        return $this->hasMany(Coupon::class);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('status', 'published');
    }

    public function isFree(): bool
    {
        return (float) $this->fee <= 0;
    }

    /**
     * The single source of truth for "does this user have access to this
     * course" — an existing, non-suspended, non-expired Enrollment, or (if
     * none exists yet) an active subscriber, in which case an Enrollment is
     * lazily created here (source = 'subscription', no baked-in expiry —
     * access is re-validated live against subscription status on every call
     * rather than trusting a stored date, since there's no renewal webhook
     * to keep a stored expiry in sync).
     */
    public function enrollmentFor(User $user): ?Enrollment
    {
        $enrollment = $this->enrollments()->where('user_id', $user->id)->first();

        if ($enrollment && $enrollment->status !== 'suspended' && ! $enrollment->hasExpired()) {
            return $enrollment;
        }

        if (! $enrollment && $user->hasActiveSubscription()) {
            return $this->enrollments()->create([
                'user_id' => $user->id,
                'status' => 'active',
                'source' => 'subscription',
                'enrolled_at' => now(),
                'access_expires_at' => null,
            ]);
        }

        return null;
    }

    public static function generateUniqueSlug(string $title): string
    {
        $base = Str::slug(str_replace(self::TITLE_PREFIX, '', $title));
        $slug = $base;
        $suffix = 2;

        while (self::where('slug', $slug)->exists()) {
            $slug = "{$base}-{$suffix}";
            $suffix++;
        }

        return $slug;
    }

    public static function generateUniqueCode(): string
    {
        do {
            $code = 'JGLC-'.random_int(1000, 9999);
        } while (self::where('code', $code)->exists());

        return $code;
    }

    /**
     * Refreshes the denormalized module_count/lesson_count columns used by
     * the catalogue and course cards. The auto-managed final-assessment
     * lesson (type = 'assessment') is excluded, mirroring CourseSeeder.
     */
    public function recalculateCounts(): void
    {
        $this->update([
            'module_count' => $this->modules()->count(),
            'lesson_count' => $this->lessons()->where('type', '!=', 'assessment')->count(),
        ]);
    }

    /**
     * Keeps a single curriculum entry (a lesson of type "assessment") pointing
     * at this course's final assessment, always placed at the end of the last
     * module. This is what makes the quiz reachable from the learner curriculum
     * sidebar and "Next lesson" flow (Learner\CourseWorkspaceController) —
     * without it, a course-authored quiz would never surface to learners.
     */
    public function syncAssessmentLessonPlacement(): void
    {
        $assessment = $this->assessments()->first();
        $lastModule = $this->modules()->orderByDesc('order')->first();

        $existing = $assessment
            ? Lesson::where('assessment_id', $assessment->id)->first()
            : null;

        if (! $assessment || ! $lastModule) {
            $existing?->delete();

            return;
        }

        $order = $lastModule->lessons()
            ->when($existing, fn ($q) => $q->where('id', '!=', $existing->id))
            ->count();

        if ($existing) {
            $existing->update([
                'title' => $assessment->title,
                'course_module_id' => $lastModule->id,
                'order' => $order,
            ]);

            return;
        }

        Lesson::create([
            'course_module_id' => $lastModule->id,
            'title' => $assessment->title,
            'type' => 'assessment',
            'order' => $order,
            'assessment_id' => $assessment->id,
        ]);
    }
}
