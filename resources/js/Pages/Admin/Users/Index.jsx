import { Head, router, usePage } from '@inertiajs/react';
import { useState } from 'react';
import StaffLayout from '@/Layouts/StaffLayout';
import { buildAdminNav } from '@/lib/adminNav';

function FacultyControls({ user }) {
    const [expertiseInput, setExpertiseInput] = useState(user.expertise.join(', '));

    function toggleFacultyVisibility() {
        router.patch(route('admin.users.faculty', user.id), {
            is_public_faculty: !user.is_public_faculty,
            expertise: user.expertise,
        }, { preserveScroll: true });
    }

    function saveExpertise() {
        const expertise = expertiseInput.split(',').map((s) => s.trim()).filter(Boolean);
        router.patch(route('admin.users.faculty', user.id), {
            is_public_faculty: user.is_public_faculty,
            expertise,
        }, { preserveScroll: true });
    }

    return (
        <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-border pt-3">
            <button
                onClick={toggleFacultyVisibility}
                className={`pill border ${
                    user.is_public_faculty ? 'border-success bg-success-light text-success' : 'border-border text-muted'
                }`}
            >
                {user.is_public_faculty ? 'Listed in Faculty Directory' : 'Not Listed'}
            </button>
            <input
                value={expertiseInput}
                onChange={(e) => setExpertiseInput(e.target.value)}
                onBlur={saveExpertise}
                placeholder="Expertise tags, comma separated"
                className="min-w-[220px] flex-1 rounded-md border-border text-xs focus:border-primary focus:ring-primary"
            />
        </div>
    );
}

export default function AdminUsersIndex({ users, availableRoles }) {
    const { auth } = usePage().props;

    function toggleRole(user, role) {
        const nextRoles = user.roles.includes(role)
            ? user.roles.filter((r) => r !== role)
            : [...user.roles, role];

        router.patch(route('admin.users.roles', user.id), { roles: nextRoles }, { preserveScroll: true });
    }

    return (
        <StaffLayout title="User Management" eyebrow="Command Centre" nav={buildAdminNav(auth.roles)}>
            <Head title="Admin — Users" />

            <div className="space-y-4">
                {users.map((u) => (
                    <div key={u.id} className="card p-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <p className="font-medium text-text">{u.name}</p>
                                <p className="text-xs text-muted">{u.email}</p>
                            </div>
                        </div>
                        <div className="mt-3 flex flex-wrap gap-2">
                            {availableRoles.map((role) => {
                                const active = u.roles.includes(role);
                                return (
                                    <button
                                        key={role}
                                        onClick={() => toggleRole(u, role)}
                                        className={`pill border ${
                                            active ? 'border-primary bg-primary-light text-primary' : 'border-border text-muted hover:text-text'
                                        }`}
                                    >
                                        {role}
                                    </button>
                                );
                            })}
                        </div>

                        {u.roles.includes('Instructor') && <FacultyControls user={u} />}
                    </div>
                ))}
            </div>
        </StaffLayout>
    );
}
