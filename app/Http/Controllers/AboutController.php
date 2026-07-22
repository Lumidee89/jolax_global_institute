<?php

namespace App\Http\Controllers;

use App\Models\User;
use Inertia\Inertia;
use Inertia\Response;

class AboutController extends Controller
{
    public function index(): Response
    {
        $founder = User::where('email', 'yemi.adebanjo@jglc.test')->first();

        return Inertia::render('Public/About', [
            'founder' => $founder ? [
                'name' => $founder->name,
                'headline' => $founder->headline,
                'bio' => $founder->bio,
            ] : null,
        ]);
    }
}
