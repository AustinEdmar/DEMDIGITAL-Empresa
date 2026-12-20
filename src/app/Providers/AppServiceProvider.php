<?php

namespace App\Providers;

use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Support\Str;

class AppServiceProvider extends ServiceProvider
{
    public function register(): void
    {
    }

    public function boot(): void
    {
        RateLimiter::for('login', fn(Request $r) => Limit::perMinute(5)->by(Str::lower((string) $r->input('email')) . '|' . $r->ip()));
        RateLimiter::for('contacto', fn(Request $r) => [
            Limit::perMinute(3)->by($r->ip()),
            Limit::perDay(30)->by($r->ip()),
        ]);
    }
}