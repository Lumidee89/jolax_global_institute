<?php

namespace App\Providers;

use App\Payments\ManualGateway;
use App\Payments\PaymentManager;
use App\Payments\PaystackGateway;
use Illuminate\Support\Facades\Vite;
use Illuminate\Support\ServiceProvider;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        $this->app->singleton(PaymentManager::class, function () {
            $manager = new PaymentManager();
            $manager->register(new ManualGateway());
            $manager->register(new PaystackGateway());

            return $manager;
        });
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        Vite::prefetch(concurrency: 3);
    }
}
