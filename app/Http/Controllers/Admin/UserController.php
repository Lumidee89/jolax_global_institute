<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\AuditLog;
use App\Models\User;
use Database\Seeders\RoleSeeder;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class UserController extends Controller
{
    public function index(): Response
    {
        $users = User::with('roles')->orderBy('name')->get();

        return Inertia::render('Admin/Users/Index', [
            'users' => $users->map(fn (User $u) => [
                'id' => $u->id,
                'name' => $u->name,
                'email' => $u->email,
                'is_active' => $u->is_active,
                'roles' => $u->roles->pluck('name'),
                'is_public_faculty' => $u->is_public_faculty,
                'expertise' => $u->expertise ?? [],
            ]),
            'availableRoles' => RoleSeeder::ROLES,
        ]);
    }

    public function updateRoles(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'roles' => 'array',
            'roles.*' => 'in:'.implode(',', RoleSeeder::ROLES),
        ]);

        $user->syncRoles($data['roles'] ?? []);

        AuditLog::record('user.roles_changed', $user, ['roles' => $data['roles'] ?? []]);

        return back()->with('success', "Roles updated for {$user->name}.");
    }

    public function updateFaculty(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'is_public_faculty' => 'boolean',
            'expertise' => 'array',
            'expertise.*' => 'string|max:60',
        ]);

        $user->update($data);

        AuditLog::record('user.faculty_updated', $user, $data);

        return back()->with('success', "Faculty directory settings updated for {$user->name}.");
    }
}
