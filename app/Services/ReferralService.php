<?php

namespace App\Services;

use App\Models\PlatformSetting;
use App\Models\ReferralReward;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class ReferralService
{
    /**
     * Credits the referrer the first time (and only the first time) the
     * person they referred pays for anything on the platform — a course,
     * a subscription, a bookstore order, an event, or a booking. The
     * `referral_rewards.referred_user_id` unique constraint is the actual
     * guarantee against double-crediting; this check just avoids a wasted
     * query/transaction on the common case where there's no referrer.
     */
    public function rewardFirstPayment(User $payer, string $note): void
    {
        if (! $payer->referred_by_user_id) {
            return;
        }

        if (ReferralReward::where('referred_user_id', $payer->id)->exists()) {
            return;
        }

        $amount = (float) PlatformSetting::current()->referral_reward_amount;

        if ($amount <= 0) {
            return;
        }

        DB::transaction(function () use ($payer, $amount, $note) {
            ReferralReward::create([
                'referrer_user_id' => $payer->referred_by_user_id,
                'referred_user_id' => $payer->id,
                'amount' => $amount,
                'currency' => 'USD',
                'note' => $note,
            ]);

            User::where('id', $payer->referred_by_user_id)->increment('wallet_balance', $amount);
        });
    }
}
