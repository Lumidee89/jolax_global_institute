<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ReferralReward;
use Inertia\Inertia;
use Inertia\Response;

class ReferralController extends Controller
{
    public function index(): Response
    {
        $rewards = ReferralReward::with(['referrer', 'referred'])->latest()->take(100)->get();

        return Inertia::render('Admin/Referrals/Index', [
            'rewards' => $rewards->map(fn (ReferralReward $r) => [
                'referrer' => $r->referrer->name,
                'referrer_email' => $r->referrer->email,
                'referred' => $r->referred->name,
                'amount' => $r->amount,
                'currency' => $r->currency,
                'note' => $r->note,
                'created_at' => $r->created_at->toDateString(),
            ]),
            'totals' => [
                'count' => ReferralReward::count(),
                'paidOut' => (float) ReferralReward::sum('amount'),
            ],
        ]);
    }
}
