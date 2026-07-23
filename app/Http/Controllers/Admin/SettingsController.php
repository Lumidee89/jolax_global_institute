<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\PlatformSetting;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class SettingsController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Settings', [
            'settings' => PlatformSetting::current(),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'enabled_languages' => 'array',
            'display_currencies' => 'array',
            'settlement_currency' => 'string|size:3',
            'ai_search_enabled' => 'boolean',
            'ai_recommendations_enabled' => 'boolean',
            'subscriptions_enabled' => 'boolean',
            'subscription_monthly_price' => 'required|numeric|min:0',
            'subscription_yearly_price' => 'required|numeric|min:0',
            'referral_reward_amount' => 'required|numeric|min:0',
        ]);

        $settings = PlatformSetting::current();
        $settings->update($data);

        AuditLog::record('settings.updated', $settings, $data);

        return back()->with('success', 'Platform settings saved.');
    }
}
