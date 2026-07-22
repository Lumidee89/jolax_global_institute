<?php

namespace Database\Seeders;

use App\Models\AppointmentService;
use App\Models\AppointmentSlot;
use App\Models\DigitalResource;
use App\Models\Event;
use App\Models\OrganisationEnquiry;
use App\Models\Post;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ModulesSeeder extends Seeder
{
    /**
     * Sample content for the modules built in Phase Two so their pages
     * aren't empty on first load: Faculty, Insights, Events, Digital
     * Library, Bookstore, Mentorship/Consulting, and the Corporate/
     * Consulting enquiry pipeline.
     */
    public function run(): void
    {
        $yemi = User::where('email', 'yemi.adebanjo@jglc.test')->firstOrFail();

        $yemi->update([
            'is_public_faculty' => true,
            'expertise' => ['Institutional Governance', 'Executive Strategy', 'Ethical Leadership'],
        ]);

        $this->seedPosts($yemi);
        $this->seedEvents();
        $this->seedResources();
        $this->seedProducts();
        $this->seedAppointments($yemi);
        $this->seedEnquiries();
    }

    private function seedPosts(User $author): void
    {
        $posts = [
            [
                'title' => 'Why Responsible Leadership Is an Institutional Discipline, Not a Personality Trait',
                'category' => 'Leadership',
                'excerpt' => 'Institutions that depend on one virtuous leader are one resignation away from crisis. Responsibility has to be engineered into structure.',
                'body' => "Institutions that depend on one virtuous leader are one resignation away from crisis.\n\nResponsible leadership is often taught as a personal virtue — patience, humility, integrity. Those matter, but they are not sufficient. An institution that relies on the character of whoever currently holds office has not built responsibility; it has built a dependency.\n\nThe more durable approach treats responsibility as a structural property: decision rights that are documented, escalation paths that are known in advance, and accountability that survives a change in leadership. This is the difference between an institution that recovers from a bad actor and one that is defined by them.",
            ],
            [
                'title' => 'The Theoretical Traditions Behind Your Leadership Instincts',
                'category' => 'Theory & Practice',
                'excerpt' => 'Most leadership advice is a fragment of a larger theoretical tradition. Knowing which one you are standing on changes how you apply it.',
                'body' => "Most leadership advice is a fragment of a larger theoretical tradition, stripped of the context that made it coherent.\n\nWhen someone tells you to 'lead by example,' they are quoting behavioural theory. When someone tells you 'it depends on the situation,' they are quoting contingency theory. Neither is wrong — but applied outside its tradition, each becomes a slogan rather than a method.\n\nThe discipline of good leadership judgement is knowing which tradition a given piece of advice descends from, and whether your present context is the kind of context that tradition was built for.",
            ],
            [
                'title' => 'Purpose Is Not a Job Description',
                'category' => 'Personal Leadership',
                'excerpt' => 'A useful test for any purpose statement: if you changed industries tomorrow, would it still make sense?',
                'body' => "A useful test for any purpose statement: if you changed industries tomorrow, would it still make sense?\n\nMany leaders write purpose statements that are really job descriptions in disguise — specific to a title, a company, a moment. When that role ends, the purpose statement becomes meaningless along with it, and the leader is left without a compass exactly when they need one most.\n\nGenuine purpose is portable. It should survive a change of role, employer, or even industry, because it describes who you are choosing to be rather than what you currently do.",
            ],
        ];

        foreach ($posts as $i => $post) {
            Post::updateOrCreate(
                ['slug' => Str::slug($post['title'])],
                [
                    'author_id' => $author->id,
                    'title' => $post['title'],
                    'excerpt' => $post['excerpt'],
                    'body' => $post['body'],
                    'category' => $post['category'],
                    'status' => 'published',
                    'published_at' => now()->subDays(10 - $i * 3),
                ]
            );
        }
    }

    private function seedEvents(): void
    {
        $events = [
            [
                'title' => 'Digital Transformation in Emerging Markets',
                'type' => 'webinar',
                'fee' => 0,
                'starts_at' => now()->addDays(10)->setTime(14, 0),
                'location' => 'Online',
                'capacity' => 300,
                'description' => 'A practitioner webinar on leading digital transformation programmes across emerging-market institutions.',
            ],
            [
                'title' => 'Global Sustainability Summit: Governance & Policy',
                'type' => 'conference',
                'fee' => 45000,
                'starts_at' => now()->addDays(30)->setTime(9, 0),
                'location' => 'London, UK',
                'capacity' => 12,
                'description' => 'A premium in-person conference on governance and policy frameworks for sustainable institutions.',
            ],
            [
                'title' => 'Adaptive EQ for C-Suite Resilience',
                'type' => 'masterclass',
                'fee' => 25000,
                'starts_at' => now()->addDays(18)->setTime(15, 30),
                'location' => 'Online',
                'capacity' => 40,
                'description' => 'An invite-style masterclass on emotional intelligence and resilience for senior executives.',
            ],
        ];

        foreach ($events as $event) {
            Event::updateOrCreate(
                ['slug' => Str::slug($event['title'])],
                [
                    'title' => $event['title'],
                    'description' => $event['description'],
                    'type' => $event['type'],
                    'fee' => $event['fee'],
                    'currency' => 'NGN',
                    'starts_at' => $event['starts_at'],
                    'ends_at' => (clone $event['starts_at'])->addHours(2),
                    'location' => $event['location'],
                    'capacity' => $event['capacity'],
                    'status' => 'published',
                ]
            );
        }
    }

    private function seedResources(): void
    {
        $resources = [
            [
                'title' => 'Adaptive Leadership in Crisis',
                'type' => 'white_paper',
                'access_level' => 'public',
                'category' => 'Leadership Framework',
                'description' => 'A comprehensive guide on maintaining organisational resilience during periods of sustained disruption.',
            ],
            [
                'title' => 'Executive Succession Toolkit',
                'type' => 'template',
                'access_level' => 'registered',
                'category' => 'Governance',
                'description' => 'Professional templates for identifying and cultivating future C-suite talent.',
            ],
            [
                'title' => 'Scale-Up Success: FinTech 500 Case Study',
                'type' => 'case_study',
                'access_level' => 'registered',
                'category' => 'Case Study',
                'description' => 'An in-depth analysis of high-growth leadership strategies across emerging fintech institutions.',
            ],
            [
                'title' => '2024 Global Executive Governance Framework',
                'type' => 'research_publication',
                'access_level' => 'premium',
                'category' => 'Governance',
                'description' => 'JGLC\'s flagship research publication outlining ESG-aligned governance standards for global institutions.',
            ],
        ];

        foreach ($resources as $resource) {
            $path = 'resources/'.Str::slug($resource['title']).'.txt';
            if (! Storage::disk('public')->exists($path)) {
                Storage::disk('public')->put($path, "{$resource['title']}\n\n{$resource['description']}\n\nPublished by Jolax Global Leadership Centre.");
            }

            DigitalResource::updateOrCreate(
                ['title' => $resource['title']],
                [
                    'description' => $resource['description'],
                    'file_path' => $path,
                    'type' => $resource['type'],
                    'category' => $resource['category'],
                    'access_level' => $resource['access_level'],
                    'is_published' => true,
                ]
            );
        }
    }

    private function seedProducts(): void
    {
        $products = [
            [
                'title' => 'The Architecture of Authority (E-Book)',
                'type' => 'digital',
                'price' => 12000,
                'description' => 'Yemi Adebanjo\'s seminal work on executive strategy and institutional development.',
            ],
            [
                'title' => 'Global Governance in the Digital Age (E-Book)',
                'type' => 'digital',
                'price' => 12000,
                'description' => 'A practitioner\'s guide to governance frameworks for digitally-transformed institutions.',
            ],
            [
                'title' => 'JGLC Leadership Field Journal (Printed Edition)',
                'type' => 'physical',
                'price' => 18000,
                'description' => 'A hardcover structured journal for executive reflection, goal-setting, and leadership review.',
                'stock' => 50,
                'shipping_cost' => 3500,
            ],
        ];

        foreach ($products as $product) {
            $filePath = null;
            if ($product['type'] === 'digital') {
                $filePath = 'products/'.Str::slug($product['title']).'.txt';
                if (! Storage::disk('public')->exists($filePath)) {
                    Storage::disk('public')->put($filePath, "{$product['title']}\n\n{$product['description']}\n\n(c) Jolax Global Leadership Centre.");
                }
            }

            Product::updateOrCreate(
                ['slug' => Str::slug($product['title'])],
                [
                    'title' => $product['title'],
                    'description' => $product['description'],
                    'type' => $product['type'],
                    'price' => $product['price'],
                    'currency' => 'NGN',
                    'file_path' => $filePath,
                    'stock' => $product['stock'] ?? null,
                    'shipping_cost' => $product['shipping_cost'] ?? null,
                    'is_published' => true,
                ]
            );
        }
    }

    private function seedAppointments(User $faculty): void
    {
        $mentorship = AppointmentService::updateOrCreate(
            ['faculty_id' => $faculty->id, 'type' => 'mentorship', 'title' => 'Governance Q&A Mentorship Session'],
            [
                'description' => 'A one-on-one session to discuss institutional governance challenges specific to your organisation.',
                'fee' => 0,
                'currency' => 'NGN',
                'duration_minutes' => 30,
                'is_active' => true,
            ]
        );

        $consulting = AppointmentService::updateOrCreate(
            ['faculty_id' => $faculty->id, 'type' => 'consulting', 'title' => 'Strategic Leadership Consulting'],
            [
                'description' => 'A focused strategic consulting session for individual executives navigating a leadership transition.',
                'fee' => 75000,
                'currency' => 'NGN',
                'duration_minutes' => 45,
                'is_active' => true,
            ]
        );

        foreach ([$mentorship, $consulting] as $service) {
            if ($service->slots()->count() > 0) {
                continue;
            }

            foreach ([3, 7, 14] as $daysOut) {
                $start = now()->addDays($daysOut)->setTime(14, 0);
                AppointmentSlot::create([
                    'appointment_service_id' => $service->id,
                    'starts_at' => $start,
                    'ends_at' => (clone $start)->addMinutes($service->duration_minutes),
                    'capacity' => 1,
                ]);
            }
        }
    }

    private function seedEnquiries(): void
    {
        $enquiries = [
            [
                'type' => 'corporate_learning',
                'organisation_name' => 'Sterling & Cole Advisory',
                'industry' => 'Financial Services',
                'contact_name' => 'Marcus Sterling',
                'contact_email' => 'marcus@sterlingcole.example',
                'message' => 'We are looking to enrol our senior management cohort (approx. 40 leaders) in a customised governance certification track.',
            ],
            [
                'type' => 'consulting',
                'organisation_name' => 'Northbridge Health Systems',
                'industry' => 'Healthcare',
                'contact_name' => 'Dr. Amara Okafor',
                'contact_email' => 'amara.okafor@northbridge.example',
                'message' => 'We would like a proposal for an organisation-wide leadership consulting engagement following a recent executive transition.',
            ],
        ];

        foreach ($enquiries as $enquiry) {
            OrganisationEnquiry::updateOrCreate(
                ['organisation_name' => $enquiry['organisation_name']],
                [
                    'type' => $enquiry['type'],
                    'industry' => $enquiry['industry'],
                    'contact_name' => $enquiry['contact_name'],
                    'contact_email' => $enquiry['contact_email'],
                    'message' => $enquiry['message'],
                    'status' => 'new',
                ]
            );
        }
    }
}
