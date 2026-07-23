<?php

namespace App\Http\Controllers\Learner;

use App\Http\Controllers\Controller;
use App\Models\ReferralReward;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class ReferralController extends Controller
{
    public function index(): Response
    {
        $user = Auth::user();

        return Inertia::render('Learner/Referrals/Index', [
            'referralCode' => $user->referral_code,
            'walletBalance' => (float) $user->wallet_balance,
            'referredCount' => $user->referredUsers()->count(),
            'rewards' => $user->referralRewardsEarned()->with('referred')->latest()->get()->map(fn (ReferralReward $r) => [
                'referred_name' => $r->referred->name,
                'amount' => $r->amount,
                'currency' => $r->currency,
                'note' => $r->note,
                'created_at' => $r->created_at->toDateString(),
            ]),
        ]);
    }
}
