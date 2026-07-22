<?php

namespace Database\Seeders;

use App\Models\Assessment;
use App\Models\Course;
use App\Models\CourseModule;
use App\Models\Lesson;
use App\Models\Question;
use App\Models\ThematicField;
use App\Models\Transcript;
use App\Models\User;
use Illuminate\Database\Seeder;

class CourseSeeder extends Seeder
{
    /**
     * The three priority courses called out in PRD §17.3 / Appendix B — the
     * only fully-built course records in this pass. The remaining 228
     * catalogue titles are deliberately not seeded yet.
     */
    public function run(): void
    {
        $instructor = User::where('email', 'yemi.adebanjo@jglc.test')->firstOrFail();
        $field = ThematicField::where('slug', 'leadership-foundations-and-intellectual-practice')->firstOrFail();

        foreach ($this->courseDefinitions() as $definition) {
            $this->buildCourse($definition, $instructor, $field);
        }
    }

    private function buildCourse(array $def, User $instructor, ThematicField $field): void
    {
        $course = Course::updateOrCreate(
            ['code' => $def['code']],
            [
                'slug' => $def['slug'],
                'title' => Course::TITLE_PREFIX.$def['title'],
                'short_description' => $def['short_description'],
                'overview' => $def['overview'],
                'learning_outcomes' => $def['learning_outcomes'],
                'intended_participants' => $def['intended_participants'],
                'thematic_field_id' => $field->id,
                'instructor_id' => $instructor->id,
                'duration_text' => $def['duration_text'],
                'expected_hours' => $def['expected_hours'],
                'fee' => $def['fee'],
                'currency' => 'NGN',
                'status' => 'published',
                'delivery_mode' => 'self_paced',
                'progression_mode' => 'sequential',
                'access_period_type' => 'lifetime',
                'pass_mark' => 70,
                'max_attempts' => 3,
                'featured' => true,
                'published_at' => now(),
            ]
        );

        // Wipe and rebuild curriculum on reseed so this stays idempotent.
        $course->modules()->each(fn (CourseModule $m) => $m->lessons()->delete());
        $course->modules()->delete();
        $course->assessments()->delete();

        $assessment = Assessment::create([
            'course_id' => $course->id,
            'title' => $def['assessment']['title'],
            'instructions' => $def['assessment']['instructions'],
            'type' => 'quiz',
            'pass_mark' => 70,
            'max_attempts' => 3,
        ]);

        foreach ($def['assessment']['questions'] as $order => $q) {
            Question::create([
                'assessment_id' => $assessment->id,
                'type' => 'multiple_choice',
                'prompt' => $q['prompt'],
                'options' => $q['options'],
                'correct_answer' => [$q['correct']],
                'points' => 1,
                'order' => $order,
            ]);
        }

        $lessonCount = 0;
        foreach ($def['modules'] as $moduleOrder => $moduleDef) {
            $module = CourseModule::create([
                'course_id' => $course->id,
                'title' => $moduleDef['title'],
                'description' => $moduleDef['description'],
                'order' => $moduleOrder,
            ]);

            foreach ($moduleDef['lessons'] as $lessonOrder => $lessonDef) {
                $lesson = Lesson::create([
                    'course_module_id' => $module->id,
                    'title' => $lessonDef['title'],
                    'type' => 'video',
                    'order' => $lessonOrder,
                    'duration_seconds' => $lessonDef['duration_seconds'],
                    'content' => $lessonDef['description'],
                    'is_previewable' => $moduleOrder === 0 && $lessonOrder === 0,
                ]);
                $lessonCount++;

                Transcript::create([
                    'lesson_id' => $lesson->id,
                    'language' => 'en',
                    'status' => 'approved',
                    'version' => 1,
                    'segments' => $lessonDef['segments'],
                    'approved_by' => $instructor->id,
                    'approved_at' => now(),
                ]);
            }

            // Final module ends with the course assessment as a curriculum entry.
            if ($moduleOrder === count($def['modules']) - 1) {
                Lesson::create([
                    'course_module_id' => $module->id,
                    'title' => $def['assessment']['title'],
                    'type' => 'assessment',
                    'order' => count($moduleDef['lessons']),
                    'assessment_id' => $assessment->id,
                ]);
            }
        }

        $course->update([
            'module_count' => count($def['modules']),
            'lesson_count' => $lessonCount,
        ]);
    }

    private function courseDefinitions(): array
    {
        return [
            $this->foundationsOfResponsibleLeadership(),
            $this->leadershipPhilosophyAndTheoreticalTraditions(),
            $this->leadershipIdentityAndPurposeAssignment(),
        ];
    }

    private function foundationsOfResponsibleLeadership(): array
    {
        return [
            'code' => 'JGLC-101',
            'slug' => 'foundations-of-responsible-leadership',
            'title' => 'Foundations of Responsible Leadership',
            'short_description' => 'Master the ethical frameworks and strategic decision-making processes required to lead global institutions with integrity.',
            'overview' => 'This foundational qualification examines leadership as an act of ethical stewardship rather than positional authority. Participants will study how blue-chip institutions balance stakeholder value with long-term sustainability, and build a personal framework for responsible decision-making under pressure.',
            'learning_outcomes' => [
                'Apply ethical decision frameworks in complex global scenarios.',
                'Define the pillars of corporate social responsibility and stakeholder capitalism.',
                'Develop a personal leadership manifesto rooted in integrity.',
                'Implement risk-mitigation strategies for institutional reputation.',
            ],
            'intended_participants' => 'Mid-to-senior professionals moving into institutional leadership roles, and founders formalising governance practice.',
            'duration_text' => '6 Weeks · Self-Paced',
            'expected_hours' => 18,
            'fee' => 185000,
            'modules' => [
                [
                    'title' => 'Ethical Foundations',
                    'description' => 'Why responsibility, not authority, is the true engine of institutional stability.',
                    'lessons' => [
                        [
                            'title' => 'The Ethics of Influence',
                            'duration_seconds' => 150,
                            'description' => 'An introduction to power, influence, and the moral obligations that come with institutional authority.',
                            'segments' => [
                                ['start' => 0, 'end' => 9, 'text' => 'Good morning, and welcome to Foundations of Responsible Leadership.'],
                                ['start' => 9, 'end' => 22, 'text' => "In today's global landscape, leadership is no longer just about strategic direction; it is about ethical stewardship."],
                                ['start' => 22, 'end' => 38, 'text' => 'Every leader operates with a form of influence, and influence without responsibility becomes a liability to the institutions we serve.'],
                                ['start' => 38, 'end' => 55, 'text' => 'We will examine how legitimate authority is earned, exercised, and occasionally, rightly withdrawn.'],
                                ['start' => 55, 'end' => 74, 'text' => 'Responsible leadership requires a dual focus: stakeholder value and long-term institutional sustainability.'],
                                ['start' => 74, 'end' => 96, 'text' => 'By the end of this lesson, you will be able to distinguish positional power from moral authority, and understand why only the latter endures.'],
                                ['start' => 96, 'end' => 118, 'text' => 'We will close with a short case study on how one governing board responded when short-term profit conflicted with long-term trust.'],
                                ['start' => 118, 'end' => 140, 'text' => "Let's begin by defining what we mean by responsibility in an institutional, rather than a purely personal, context."],
                            ],
                        ],
                        [
                            'title' => 'Defining Responsibility in the 21st Century',
                            'duration_seconds' => 130,
                            'description' => 'How institutional definitions of responsibility have shifted with globalisation, technology, and stakeholder expectations.',
                            'segments' => [
                                ['start' => 0, 'end' => 12, 'text' => "Welcome back. In this lesson we're diving deep into what responsibility truly means in a global institutional context."],
                                ['start' => 12, 'end' => 30, 'text' => 'Historically, responsibility was framed narrowly around shareholders and quarterly performance.'],
                                ['start' => 30, 'end' => 50, 'text' => 'Today, institutional blue-chip organisations are shifting their core KPIs to reflect a wider circle of accountability.'],
                                ['start' => 50, 'end' => 70, 'text' => 'This balance between local governance and international standards is critical for any graduate of this programme to master.'],
                                ['start' => 70, 'end' => 92, 'text' => "We will next examine the Stewardship Framework, which serves as the backbone of this course's curriculum."],
                                ['start' => 92, 'end' => 112, 'text' => 'This framework has been reviewed by practising governance faculty and is recognised as a credible standard for institutional accountability.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Global Stakeholder Alignment',
                    'description' => 'Navigating the diverse interests of shareholders, employees, and the global community.',
                    'lessons' => [
                        [
                            'title' => 'Stakeholder Theory in Practice',
                            'duration_seconds' => 145,
                            'description' => 'A practical walkthrough of stakeholder mapping and prioritisation under competing pressures.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'Stakeholder theory sounds academic until the day two of your stakeholders want opposite outcomes.'],
                                ['start' => 14, 'end' => 34, 'text' => 'In this lesson we build a practical map: who has power, who has legitimacy, and who has urgency.'],
                                ['start' => 34, 'end' => 56, 'text' => 'A responsible leader does not simply average competing demands — they sequence them against the institution\'s stated mission.'],
                                ['start' => 56, 'end' => 78, 'text' => 'We will walk through a live example: a board balancing investor pressure against a community commitment.'],
                                ['start' => 78, 'end' => 100, 'text' => 'Notice how transparency, not compromise, is usually the variable that restores trust.'],
                                ['start' => 100, 'end' => 124, 'text' => 'Your assignment this week is to map the stakeholders of your own organisation using the template provided.'],
                            ],
                        ],
                        [
                            'title' => 'Case Study: Global Corporate Social Responsibility',
                            'duration_seconds' => 138,
                            'description' => 'Analysing how three multinational institutions handled a stakeholder conflict differently — and what it cost or earned them.',
                            'segments' => [
                                ['start' => 0, 'end' => 16, 'text' => "Today's case study looks at three multinational institutions facing the same dilemma."],
                                ['start' => 16, 'end' => 38, 'text' => 'Each chose a different response: denial, minimal compliance, and full transparency.'],
                                ['start' => 38, 'end' => 60, 'text' => 'Only one of the three retained stakeholder trust twelve months later — and it was not the fastest responder.'],
                                ['start' => 60, 'end' => 84, 'text' => 'We will unpack why speed without candour actually accelerates reputational damage.'],
                                ['start' => 84, 'end' => 108, 'text' => 'Pay close attention to the sequence of public statements — this is the pattern you will be assessed on.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Sustainable Strategic Frameworks',
                    'description' => 'Integrating long-term social value with institutional performance targets.',
                    'lessons' => [
                        [
                            'title' => 'Integrating Long-Term Value with Institutional Performance',
                            'duration_seconds' => 142,
                            'description' => 'Building a scorecard that holds short-term performance and long-term responsibility in the same frame.',
                            'segments' => [
                                ['start' => 0, 'end' => 15, 'text' => 'Institutions rarely fail because they lacked a strategy — they fail because their strategy ignored a horizon.'],
                                ['start' => 15, 'end' => 36, 'text' => 'In this lesson we design a scorecard that holds quarterly performance and decade-long responsibility side by side.'],
                                ['start' => 36, 'end' => 58, 'text' => 'You will learn to translate an ethical commitment into a measurable operational target.'],
                                ['start' => 58, 'end' => 82, 'text' => 'This is the skill that separates leaders who talk about values from leaders whose institutions actually keep them.'],
                                ['start' => 82, 'end' => 104, 'text' => 'We will close with the framework you will apply directly in your capstone simulation.'],
                            ],
                        ],
                        [
                            'title' => 'The Capstone Simulation Briefing',
                            'duration_seconds' => 120,
                            'description' => 'Instructions and context for the final applied scenario that anchors this qualification.',
                            'segments' => [
                                ['start' => 0, 'end' => 13, 'text' => 'Congratulations on reaching the final briefing of Foundations of Responsible Leadership.'],
                                ['start' => 13, 'end' => 32, 'text' => 'Your capstone scenario places you as the incoming executive of an institution mid-crisis.'],
                                ['start' => 32, 'end' => 54, 'text' => 'You will apply everything from ethical influence to stakeholder sequencing under real time pressure.'],
                                ['start' => 54, 'end' => 76, 'text' => 'Once you have reviewed the brief, proceed to the assessment to demonstrate mastery of this qualification.'],
                                ['start' => 76, 'end' => 96, 'text' => 'Good luck — and remember, the goal is not a perfect answer, but a defensible one.'],
                            ],
                        ],
                    ],
                ],
            ],
            'assessment' => [
                'title' => 'The Integrity Quiz',
                'instructions' => 'Answer all questions. A pass mark of 70% is required; you may retake this assessment until you pass.',
                'questions' => [
                    ['prompt' => 'According to this course, what ultimately distinguishes positional power from moral authority?', 'options' => [['key' => 'a', 'label' => 'The size of the budget a leader controls'], ['key' => 'b', 'label' => 'Whether the influence is earned and sustained through trust'], ['key' => 'c', 'label' => 'The leader\'s job title'], ['key' => 'd', 'label' => 'How long the leader has held office']], 'correct' => 'b'],
                    ['prompt' => 'In the Global CSR case study, which response pattern best preserved stakeholder trust?', 'options' => [['key' => 'a', 'label' => 'The fastest public statement, regardless of content'], ['key' => 'b', 'label' => 'Denial until legal exposure was clear'], ['key' => 'c', 'label' => 'Minimal compliance with no further comment'], ['key' => 'd', 'label' => 'Full transparency, even where it was uncomfortable']], 'correct' => 'd'],
                    ['prompt' => 'Stakeholder mapping in this course prioritises stakeholders by which three factors?', 'options' => [['key' => 'a', 'label' => 'Power, legitimacy, and urgency'], ['key' => 'b', 'label' => 'Revenue, headcount, and tenure'], ['key' => 'c', 'label' => 'Popularity, seniority, and location'], ['key' => 'd', 'label' => 'Budget, title, and department']], 'correct' => 'a'],
                    ['prompt' => 'What is the purpose of the long-term/short-term scorecard introduced in Module 3?', 'options' => [['key' => 'a', 'label' => 'To replace quarterly reporting entirely'], ['key' => 'b', 'label' => 'To hold short-term performance and long-term responsibility in the same frame'], ['key' => 'c', 'label' => 'To satisfy external auditors only'], ['key' => 'd', 'label' => 'To reduce reporting frequency']], 'correct' => 'b'],
                    ['prompt' => 'In the capstone scenario, what is the stated goal of your response?', 'options' => [['key' => 'a', 'label' => 'A perfect, risk-free answer'], ['key' => 'b', 'label' => 'The fastest possible resolution'], ['key' => 'c', 'label' => 'A defensible decision under real constraints'], ['key' => 'd', 'label' => 'Avoiding all stakeholder communication']], 'correct' => 'c'],
                ],
            ],
        ];
    }

    private function leadershipPhilosophyAndTheoreticalTraditions(): array
    {
        return [
            'code' => 'JGLC-102',
            'slug' => 'leadership-philosophy-and-theoretical-traditions',
            'title' => 'Leadership Philosophy and Theoretical Traditions',
            'short_description' => 'Examine the major philosophical traditions and theoretical schools that have shaped how leadership is understood, taught, and practised.',
            'overview' => 'From classical antiquity to contemporary systems thinking, this qualification traces the intellectual traditions behind modern leadership practice and equips participants to consciously choose — rather than inherit by accident — the theoretical lens they lead from.',
            'learning_outcomes' => [
                'Trace the major theoretical traditions in leadership thought from antiquity to the present.',
                'Distinguish trait, behavioural, and contingency approaches to leadership.',
                'Evaluate transformational, servant, and systems-based leadership schools.',
                'Construct a personal leadership philosophy grounded in a defensible theoretical position.',
            ],
            'intended_participants' => 'Emerging and current leaders who want an intellectually rigorous foundation beneath their practice, and educators teaching leadership.',
            'duration_text' => '5 Weeks · Self-Paced',
            'expected_hours' => 15,
            'fee' => 165000,
            'modules' => [
                [
                    'title' => 'Classical and Modern Foundations',
                    'description' => 'From antiquity to the mid-20th century theories that first tried to formalise leadership as a subject of study.',
                    'lessons' => [
                        [
                            'title' => 'From Antiquity to Modernity: Tracing Leadership Thought',
                            'duration_seconds' => 140,
                            'description' => 'How philosophers, generals, and early administrators first theorised what makes leadership legitimate.',
                            'segments' => [
                                ['start' => 0, 'end' => 12, 'text' => 'Welcome to Leadership Philosophy and Theoretical Traditions.'],
                                ['start' => 12, 'end' => 32, 'text' => 'Long before management theory existed as a discipline, philosophers were already asking what makes authority legitimate.'],
                                ['start' => 32, 'end' => 54, 'text' => 'We will trace a line from classical political philosophy through early administrative theory into the 20th century.'],
                                ['start' => 54, 'end' => 76, 'text' => 'This is not a history lesson for its own sake — every modern leadership model you will encounter descends from one of these traditions.'],
                                ['start' => 76, 'end' => 98, 'text' => 'By the end of this lesson you will be able to name the tradition underneath any leadership advice you are given.'],
                            ],
                        ],
                        [
                            'title' => 'Trait, Behavioural and Contingency Theories',
                            'duration_seconds' => 132,
                            'description' => 'A critical tour of the three dominant 20th-century schools and why each was eventually found incomplete.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'The 20th century produced three dominant schools: trait theory, behavioural theory, and contingency theory.'],
                                ['start' => 14, 'end' => 36, 'text' => 'Trait theory asked: what innate qualities separate leaders from everyone else? It was intuitive, and largely wrong.'],
                                ['start' => 36, 'end' => 58, 'text' => 'Behavioural theory shifted the question to what leaders do, which proved far more teachable.'],
                                ['start' => 58, 'end' => 82, 'text' => 'Contingency theory then argued that the right behaviour depends entirely on context — there is no single best style.'],
                                ['start' => 82, 'end' => 104, 'text' => 'We will use this progression to explain why so much leadership advice contradicts other leadership advice.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Contemporary Theoretical Schools',
                    'description' => 'Transformational, servant, and systems perspectives that dominate current leadership discourse.',
                    'lessons' => [
                        [
                            'title' => 'Transformational and Servant Leadership Traditions',
                            'duration_seconds' => 136,
                            'description' => 'Comparing two influential but often conflated traditions and where they genuinely diverge.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'Transformational and servant leadership are frequently taught together, and frequently confused.'],
                                ['start' => 14, 'end' => 36, 'text' => 'Transformational leadership centres on inspiring followers toward a shared vision that exceeds self-interest.'],
                                ['start' => 36, 'end' => 58, 'text' => 'Servant leadership inverts the hierarchy entirely — the leader\'s primary role is to serve the growth of those they lead.'],
                                ['start' => 58, 'end' => 80, 'text' => 'We will examine where these traditions reinforce each other, and where they can quietly work against one another.'],
                                ['start' => 80, 'end' => 102, 'text' => 'Your task this week is to identify which tradition currently shapes your own default leadership instinct.'],
                            ],
                        ],
                        [
                            'title' => 'Systems and Complexity Perspectives on Leadership',
                            'duration_seconds' => 128,
                            'description' => 'Why the newest school treats the institution, not the individual, as the primary unit of leadership.',
                            'segments' => [
                                ['start' => 0, 'end' => 15, 'text' => 'The newest major tradition treats leadership as a property of systems, not individuals.'],
                                ['start' => 15, 'end' => 38, 'text' => 'Under this lens, a "great leader" in a dysfunctional system will still produce dysfunctional outcomes.'],
                                ['start' => 38, 'end' => 60, 'text' => 'We will study how complexity theory reframes leadership as designing conditions rather than issuing direction.'],
                                ['start' => 60, 'end' => 84, 'text' => 'This tradition is especially relevant for leaders operating across multiple institutions or geographies at once.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Applying Theory to Practice',
                    'description' => 'Selecting and defending a theoretical position, then synthesising it into a working philosophy.',
                    'lessons' => [
                        [
                            'title' => 'Choosing a Theoretical Lens for Your Context',
                            'duration_seconds' => 124,
                            'description' => 'A decision framework for matching theoretical tradition to institutional context rather than personal preference.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'No single tradition is correct in every context — the discipline is in choosing deliberately.'],
                                ['start' => 14, 'end' => 36, 'text' => 'We will walk through a decision framework matching institutional stage and stakes to theoretical approach.'],
                                ['start' => 36, 'end' => 58, 'text' => 'A crisis-stage institution and a stable, mature one call for genuinely different theoretical emphases.'],
                                ['start' => 58, 'end' => 80, 'text' => 'You will apply this framework directly to your own organisation before the final synthesis lesson.'],
                            ],
                        ],
                        [
                            'title' => 'Synthesis: Building a Personal Leadership Philosophy',
                            'duration_seconds' => 118,
                            'description' => 'Drafting a personal leadership philosophy statement grounded in an explicit, defensible theoretical position.',
                            'segments' => [
                                ['start' => 0, 'end' => 13, 'text' => 'This final lesson brings every tradition we have studied into a single working document: your leadership philosophy.'],
                                ['start' => 13, 'end' => 34, 'text' => 'A credible philosophy statement names its theoretical debts rather than pretending to be entirely original.'],
                                ['start' => 34, 'end' => 56, 'text' => 'We will review the structure your statement should follow before you proceed to the assessment.'],
                                ['start' => 56, 'end' => 78, 'text' => 'Once submitted, this document becomes the reference point for the rest of your certification journey with JGLC.'],
                            ],
                        ],
                    ],
                ],
            ],
            'assessment' => [
                'title' => 'Theoretical Traditions Review',
                'instructions' => 'Answer all questions. A pass mark of 70% is required; you may retake this assessment until you pass.',
                'questions' => [
                    ['prompt' => 'Which theory asked "what innate qualities separate leaders from everyone else," and was found largely incomplete?', 'options' => [['key' => 'a', 'label' => 'Trait theory'], ['key' => 'b', 'label' => 'Systems theory'], ['key' => 'c', 'label' => 'Servant leadership'], ['key' => 'd', 'label' => 'Contingency theory']], 'correct' => 'a'],
                    ['prompt' => 'Contingency theory\'s central claim is that:', 'options' => [['key' => 'a', 'label' => 'One leadership style is universally correct'], ['key' => 'b', 'label' => 'The right leadership behaviour depends on context'], ['key' => 'c', 'label' => 'Leadership cannot be taught'], ['key' => 'd', 'label' => 'Only innate traits determine leadership success']], 'correct' => 'b'],
                    ['prompt' => 'Servant leadership is best described as:', 'options' => [['key' => 'a', 'label' => 'Inspiring followers toward a shared vision beyond self-interest'], ['key' => 'b', 'label' => 'Inverting hierarchy so the leader serves the growth of those they lead'], ['key' => 'c', 'label' => 'Treating the institution as the primary unit of leadership'], ['key' => 'd', 'label' => 'Focusing purely on innate personal traits']], 'correct' => 'b'],
                    ['prompt' => 'Systems and complexity perspectives treat leadership primarily as:', 'options' => [['key' => 'a', 'label' => 'A property of individuals alone'], ['key' => 'b', 'label' => 'A fixed set of innate traits'], ['key' => 'c', 'label' => 'A property of systems, achieved by designing conditions'], ['key' => 'd', 'label' => 'Irrelevant to institutional outcomes']], 'correct' => 'c'],
                    ['prompt' => 'A credible personal leadership philosophy statement, per this course, should:', 'options' => [['key' => 'a', 'label' => 'Claim total originality with no theoretical debts'], ['key' => 'b', 'label' => 'Name its theoretical debts explicitly'], ['key' => 'c', 'label' => 'Avoid referencing any named tradition'], ['key' => 'd', 'label' => 'Apply identically across every institutional context']], 'correct' => 'b'],
                ],
            ],
        ];
    }

    private function leadershipIdentityAndPurposeAssignment(): array
    {
        return [
            'code' => 'JGLC-103',
            'slug' => 'leadership-identity-and-purpose-assignment',
            'title' => 'Leadership Identity and Purpose Assignment',
            'short_description' => 'Clarify the personal identity, calling, and purpose that anchor sustainable, authentic leadership across a career.',
            'overview' => 'Leaders who cannot separate role from identity burn out or drift. This qualification guides participants through a structured excavation of identity and purpose, culminating in a written leadership purpose statement they can return to under pressure.',
            'learning_outcomes' => [
                'Distinguish leadership role from leadership identity.',
                'Identify the formative narratives shaping one\'s leadership self-concept.',
                'Articulate a personal sense of purpose aligned to institutional mission.',
                'Produce a written leadership purpose statement usable under real pressure.',
            ],
            'intended_participants' => 'Leaders at any stage seeking clarity of identity and purpose, particularly those navigating transition or early burnout.',
            'duration_text' => '4 Weeks · Self-Paced',
            'expected_hours' => 12,
            'fee' => 150000,
            'modules' => [
                [
                    'title' => 'Excavating Identity',
                    'description' => 'Separating who a leader is from the role they currently occupy.',
                    'lessons' => [
                        [
                            'title' => 'The Difference Between Role and Identity',
                            'duration_seconds' => 128,
                            'description' => 'Why conflating title with self-concept is one of the most common causes of leadership fragility.',
                            'segments' => [
                                ['start' => 0, 'end' => 12, 'text' => 'Welcome to Leadership Identity and Purpose Assignment.'],
                                ['start' => 12, 'end' => 32, 'text' => 'A remarkable number of leaders cannot tell you who they are without describing what they do.'],
                                ['start' => 32, 'end' => 54, 'text' => 'That conflation of role and identity is one of the most common sources of leadership fragility.'],
                                ['start' => 54, 'end' => 76, 'text' => 'When the role changes or ends, a leader without a separate identity has nothing left to stand on.'],
                                ['start' => 76, 'end' => 98, 'text' => 'This lesson begins the work of separating the two, deliberately and honestly.'],
                            ],
                        ],
                        [
                            'title' => 'Formative Narratives and Leadership Self-Concept',
                            'duration_seconds' => 134,
                            'description' => 'Identifying the early stories that quietly shape how a leader sees their own authority and worth.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'Every leader carries formative narratives — early stories that quietly shape how they see their own authority.'],
                                ['start' => 14, 'end' => 36, 'text' => 'Some of these narratives serve us well. Others were never examined, and quietly limit us.'],
                                ['start' => 36, 'end' => 58, 'text' => 'We will use a structured reflection exercise to surface three narratives currently shaping your leadership.'],
                                ['start' => 58, 'end' => 80, 'text' => 'This is not therapy — it is diagnostic work, in service of more deliberate leadership.'],
                                ['start' => 80, 'end' => 102, 'text' => 'Complete the worksheet before moving to the next module on purpose.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Discovering Purpose',
                    'description' => 'Purpose as a durable compass, distinct from the goals of any single role.',
                    'lessons' => [
                        [
                            'title' => 'Purpose as a Leadership Compass',
                            'duration_seconds' => 122,
                            'description' => 'Why purpose, unlike a job description, should survive a change of role, employer, or industry.',
                            'segments' => [
                                ['start' => 0, 'end' => 13, 'text' => 'Purpose is not the same as a job description, and it should survive a change of role entirely.'],
                                ['start' => 13, 'end' => 34, 'text' => 'A useful test: if you changed industries tomorrow, would your stated purpose still make sense?'],
                                ['start' => 34, 'end' => 56, 'text' => 'We will use that test to separate genuine purpose statements from disguised job titles.'],
                                ['start' => 56, 'end' => 78, 'text' => 'This distinction matters most exactly when you are under pressure to compromise.'],
                            ],
                        ],
                        [
                            'title' => 'Aligning Personal Purpose with Institutional Mission',
                            'duration_seconds' => 130,
                            'description' => 'Finding genuine overlap between personal purpose and institutional mission — without forcing a false fit.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => "A leader's personal purpose and their institution's mission rarely match perfectly — and that's expected."],
                                ['start' => 14, 'end' => 36, 'text' => 'The useful question is not "do they match" but "where do they genuinely overlap."'],
                                ['start' => 36, 'end' => 58, 'text' => 'We will map that overlap using the worksheet from the previous lesson alongside your institution\'s stated mission.'],
                                ['start' => 58, 'end' => 80, 'text' => 'Where the overlap is thin, we will discuss what that honestly means for your tenure in the role.'],
                            ],
                        ],
                    ],
                ],
                [
                    'title' => 'Purpose Assignment in Practice',
                    'description' => 'Writing and stress-testing a leadership purpose statement built to survive real pressure.',
                    'lessons' => [
                        [
                            'title' => 'Writing Your Leadership Purpose Statement',
                            'duration_seconds' => 126,
                            'description' => 'A structured method for drafting a purpose statement that is specific enough to actually guide a hard decision.',
                            'segments' => [
                                ['start' => 0, 'end' => 14, 'text' => 'A purpose statement that could apply to anyone is not yet useful to you.'],
                                ['start' => 14, 'end' => 36, 'text' => 'We will use a structured method to draft a statement specific enough to guide an actual hard decision.'],
                                ['start' => 36, 'end' => 58, 'text' => 'You will draft three versions before selecting the one that survives closest scrutiny.'],
                                ['start' => 58, 'end' => 80, 'text' => 'Bring your draft into the final lesson, where we pressure-test it against a real scenario.'],
                            ],
                        ],
                        [
                            'title' => 'Sustaining Purpose Under Pressure',
                            'duration_seconds' => 116,
                            'description' => 'How to keep a purpose statement operational, not decorative, when institutional pressure is highest.',
                            'segments' => [
                                ['start' => 0, 'end' => 13, 'text' => 'A purpose statement is only as useful as its performance under real institutional pressure.'],
                                ['start' => 13, 'end' => 34, 'text' => 'In this closing lesson, we run your draft statement against a high-pressure scenario.'],
                                ['start' => 34, 'end' => 56, 'text' => 'Notice where your statement gives you a clear answer, and where it goes silent.'],
                                ['start' => 56, 'end' => 78, 'text' => 'Revise accordingly, then proceed to the assessment to complete this qualification.'],
                            ],
                        ],
                    ],
                ],
            ],
            'assessment' => [
                'title' => 'Identity and Purpose Checkpoint',
                'instructions' => 'Answer all questions. A pass mark of 70% is required; you may retake this assessment until you pass.',
                'questions' => [
                    ['prompt' => 'What does this course identify as one of the most common causes of leadership fragility?', 'options' => [['key' => 'a', 'label' => 'Too much delegation'], ['key' => 'b', 'label' => 'Conflating role with identity'], ['key' => 'c', 'label' => 'Excessive formal education'], ['key' => 'd', 'label' => 'Working across multiple institutions']], 'correct' => 'b'],
                    ['prompt' => 'The "formative narratives" exercise in Module 1 is best described as:', 'options' => [['key' => 'a', 'label' => 'A therapy session'], ['key' => 'b', 'label' => 'Diagnostic work surfacing stories that shape leadership self-concept'], ['key' => 'c', 'label' => 'A performance review'], ['key' => 'd', 'label' => 'A test of leadership skill']], 'correct' => 'b'],
                    ['prompt' => 'According to this course, a genuine purpose statement should:', 'options' => [['key' => 'a', 'label' => 'Change completely with every new job title'], ['key' => 'b', 'label' => 'Survive a change of role, employer, or industry'], ['key' => 'c', 'label' => 'Match the institution\'s mission word-for-word'], ['key' => 'd', 'label' => 'Be identical to the leader\'s job description']], 'correct' => 'b'],
                    ['prompt' => 'When personal purpose and institutional mission do not fully match, this course recommends:', 'options' => [['key' => 'a', 'label' => 'Immediately resigning'], ['key' => 'b', 'label' => 'Ignoring the institution\'s mission entirely'], ['key' => 'c', 'label' => 'Mapping the genuine area of overlap and being honest about what a thin overlap means'], ['key' => 'd', 'label' => 'Rewriting the institution\'s mission unilaterally']], 'correct' => 'c'],
                    ['prompt' => 'A purpose statement is considered "useful," per this course, when it:', 'options' => [['key' => 'a', 'label' => 'Could apply to literally anyone'], ['key' => 'b', 'label' => 'Is specific enough to guide an actual hard decision'], ['key' => 'c', 'label' => 'Is never revised after the first draft'], ['key' => 'd', 'label' => 'Avoids being tested under pressure']], 'correct' => 'b'],
                ],
            ],
        ];
    }
}
