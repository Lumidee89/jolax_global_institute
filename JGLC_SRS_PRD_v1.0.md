JOLAX GLOBAL LEADERSHIP CENTRE

Developing Leaders. Strengthening Institutions.

SOFTWARE REQUIREMENTS SPECIFICATION

AND PROJECT REQUIREMENTS DOCUMENT

Web Application Development — Learning Management System, Multilingual Learning Experience and Complete Professional Certificate Catalogue

Prepared for: Development Company / Technical Implementation Partner

Prepared on behalf of: Yemi Adebanjo, Founder and Chief Executive Officer, Jolax Global Leadership Centre Ltd

Version 1.0  |  20 July 2026



Document Control

Purpose of this Document

This Software Requirements Specification and Project Requirements Document translates the approved Jolax Global Leadership Centre institutional brief into a complete functional, technical, and business specification suitable for development-company estimation, technical design, and phased implementation. It defines what the platform must do, who may do it, how the system must behave under load, security, and compliance obligations, and what constitutes acceptance for each delivery phase.

Scope Approach

This document specifies the complete long-term product vision. Every requirement is marked as belonging to Phase One (initial launch) or a Future Phase, in line with the phased implementation approach approved by the project owner. The developer retains latitude to recommend specific technologies, providers, and engineering approaches within the constraints stated in Section 12 (Technical Architecture).

Naming Convention

The institution's public brand name is Jolax Global Leadership Centre, abbreviated JGLC. The legal corporate name, Jolax Global Leadership Centre Ltd, is reserved for policies, contracts, invoices, and formal legal notices. Both forms must be used in full and never abbreviated further; “JGLC” is the only approved abbreviation.

Document Owner and Approval Authority

Yemi Adebanjo, Founder and Chief Executive Officer of Jolax Global Leadership Centre, is the sole business owner and final decision-maker for all strategic, functional, branding, and user-experience decisions referenced in this document.



Table of Contents

1. Executive Summary and Project Vision

Jolax Global Leadership Centre is a pre-launch, global, course-based professional learning institution. This project is a ground-up build of a public website, secure learning management system, multilingual learning experience, synchronized video transcription, assessment and certification engine, mentorship and community functions, and comprehensive institutional and administrative controls. There is no legacy platform or dataset to migrate; the architecture should therefore be built clean, with long-term scalability as a first-order design constraint rather than a retrofit concern.

The institution's Year One objective is to establish international credibility as a serious professional leadership institution while building a repeatable, scalable certification engine. Revenue and enrolment matter, but they are secondary to establishing trust, structural soundness, and a technology foundation capable of supporting corporate learning, executive education, consulting, and international partnerships from the outset. Corporate learning and organisational partnerships are treated as core, strategic platform capabilities rather than later additions.

The platform's central product concept is the individual, standalone Professional Certificate course. The institution deliberately does not organise its public structure, navigation, enrolment, payment, or certification around “schools.” Every one of the 231 approved qualifications in the catalogue (Appendix A) must be independently discoverable, purchasable, studied, assessed, and certified without dependency on any other course.

1.1 Year One Success Measures

Institutional credibility and international brand positioning.

A repeatable professional certification system capable of long-term expansion.

Successful launch and delivery of high-quality Professional Certificate programmes.

Enrolment of a first cohort of paying learners from multiple countries.

A technology foundation capable of scaling into corporate learning, executive education, consulting, and international partnerships.

1.2 Revenue Streams

The platform must be architected to support multiple concurrent revenue streams rather than individual course sales alone:

Individual Professional Certificate course purchases.

Corporate and organisational leadership training contracts.

Executive education programmes.

Consulting and advisory services (individual and organisational).

Leadership coaching and mentorship programmes.

Paid webinars, conferences, and leadership events.

Digital bookstore sales (digital and physical).

Premium leadership resources and toolkits.

Institutional licensing (future phase).

1.3 Scale Targets

 

2. Institutional Identity and Branding Requirements

2.1 Naming and Presentation

Public brand: “JOLAX Global Leadership Centre”, abbreviated “JGLC.”

Legal name “Jolax Global Leadership Centre Ltd” reserved for policies, contracts, invoices, and legal notices only.

Tagline “Developing Leaders. Strengthening Institutions.” used exactly as written, without paraphrase.

Consistent naming, spelling, and capitalisation across desktop, tablet, and mobile-responsive layouts, browser titles, favicon, email templates, payment pages, dashboards, certificates, downloadable reports, metadata, structured data, and social preview images.

2.2 Brand Asset Dependency

Final brand assets — logo files, approved colour palette, typography guidelines, brand usage standards, logo variations, iconography, favicon, and social media branding assets — are currently in production and will be supplied to the developer before or during early development. This is a formal pre-development dependency: the interface may be designed and built against temporary, professionally structured placeholders, but final assets must be swapped in prior to production launch, and the design system must be tokenised (colour, type, spacing as variables, not hard-coded values) so brand assets can be substituted without redevelopment.

2.3 Homepage Communication Priorities

Design and content hierarchy on the homepage must communicate, in order of visual priority:

First — institutional identity: Jolax Global Leadership Centre is a global institution developing responsible, ethical, transformational, and system-driven leaders through Professional Certificate programmes, understood without scrolling.

Second — the Professional Certificate course catalogue, receiving the greatest visual emphasis as the platform's primary product.

Third — credibility and trust signals: professional presentation, founder credibility, testimonials, course and graduate statistics, partner organisations, and overall design quality that reads as an international professional institution rather than a generic online-course website.

2.4 Founder Presence

Yemi Adebanjo, Founder and principal faculty member, will have a dedicated Founder profile page within the About section, including biography, leadership philosophy, professional profile, publications, Professional Certificate programmes, speaking engagements, media appearances, and awards. The platform's overall brand architecture must position JGLC as the primary institutional brand capable of growing beyond any one individual, while still visibly acknowledging the founder's leadership and intellectual contribution.

2.5 Content Ownership

Jolax Global Leadership Centre will supply all final production content — institutional information, course descriptions, faculty profiles, professional biographies, policies, learning materials, digital resources, and marketing copy. The development team is not responsible for producing production copy; professionally structured placeholder content may be used strictly for build and demonstration purposes pending delivery of approved content.

2.6 Domain, Email and Marketing Integrations

The production domain, professional email service, and related digital assets will be secured by JGLC before go-live. The platform must not hard-code any domain-specific assumptions, and must support custom domain configuration, professional email integration, SSL, search-engine indexing, social media integration, Google Analytics, Google Search Console, Meta Pixel, and future digital-marketing platform integrations.

3. Platform Structure: Standalone Professional Courses

The public platform is not organised around schools. The individual Professional Certificate course is simultaneously the primary navigation object, enrolment unit, payment unit, learning unit, and certificate unit. Thematic fields (see Appendix A) exist solely as catalogue filters for discoverability and administration; they must never be presented as schools, qualifications, or compulsory learning groupings.

3.1 Structural Rules

“Schools” must not appear in main navigation, homepage sections, the student journey, database labels, or administrator workflow.

“Professional Courses” is the principal catalogue page and primary call to action.

Users can search, filter, and sort courses by thematic field, keyword, status, level, duration, instructor, and price without enrolling in any group of courses.

No school-level admission, school-level compulsory sequence, or school-level certificate may exist.

The data model must remain flexible enough to introduce learning pathways or institutional groupings later without rebuilding course records.

3.2 Qualification Naming Rule (Mandatory)

Every course must be written, displayed, and certified in full as “Professional Certificate in [Course Title].” This prefix is part of the official qualification name and is not decorative. It must appear identically on the catalogue card, course landing page, checkout, receipt, learner dashboard, transcript/result record, completion email, and certificate. The course title and the certificate title must be identical; there is no separate marketing title.

3.3 Required Course Record (Data Model)

Official full title beginning with “Professional Certificate in.”

Unique course code and URL slug.

Short description, full overview, learning outcomes, and intended participants.

Instructor/facilitator profile reference.

Duration, module count, video-lesson count, and expected learning time.

Fee, currency, enrolment status, and publication status.

Module lessons, videos, slide decks, readings, and downloadable resources.

Assessments, pass mark, allowed attempts, grading status, and completion rules.

Certificate template, unique certificate number, issue date, and verification link/QR code.

Optional internal thematic-field tag (filter only, never a qualification).

Delivery mode flag: self-paced, cohort-based, or hybrid (Section 6.1).

Lesson progression mode: sequential (locked) or open (Section 6.4).

Access-period configuration: lifetime or fixed duration (Section 6.6).

3.4 Explicit Exclusions and Safeguards

The following must not be built or reintroduced without a documented, approved change request:

Digital leadership, technology, artificial intelligence, data, digital communication, or related specialist technology courses.

Separate standalone courses bearing Yemi Adebanjo's personal theories or frameworks as independent titles; his frameworks are integrated into relevant mainstream courses instead.

Church growth courses, or courses built around individual church departments.

Division of Church Leadership, Ministry Leadership, and Kingdom Leadership into separate schools.

Merging “Professional Certificate in Leadership Discernment and Situational Sensitivity” with contextual leadership, emotional intelligence, communication, conflict management, crisis leadership, ethical leadership, or spiritual discernment titles — it must remain its own independent course record.

4. User Roles, Permissions and Access Model

The platform enforces role-based access control at the server layer, never merely by hiding interface elements in the browser. Six distinct staff roles plus the learner and anonymous-visitor roles are implemented as separate permission sets from Phase One, even though a small operational team — currently led by Yemi Adebanjo — will hold multiple roles concurrently at launch. This separation is deliberate: it allows JGLC to grow into a multi-staff institution without any restructuring of the permission model.

4.1 Role Definitions

Super Administrator

Unrestricted platform control. Yemi Adebanjo is the sole Super Administrator at launch; the system must support additional Super Administrators being appointed later (e.g., a trusted technical administrator or senior operations lead). Every Super Administrator action is recorded in an immutable audit log.

Academic Administrator

Manages course publication, academic quality, enrolment rules, academic calendars, certificate supervision, and coordination of instructors and assessors.

Instructor

Delivers courses, records learning content, responds to learner questions, and monitors learner engagement. Access is limited to assigned courses only. At launch, Yemi Adebanjo is the sole instructor and course author; the architecture must support additional named instructors without structural change.

Assessor

Reviews assignments, grades assessments requiring manual evaluation, approves practical projects, and releases assessment outcomes where applicable.

Support Officer

Responds to learner enquiries, manages support tickets, assists with enrolment issues, helps learners navigate the platform, and escalates technical problems. Must not have access to financial records or academic administration functions.

Finance Officer

Monitors payments, processes authorised refunds, reviews transaction records, generates financial reports, and reconciles payment records. Must not have authority to modify academic records or system administration settings.

Learner

Individual self-sponsored, corporate/organisation-sponsored, scholarship/sponsored, promotional/complimentary, and returning learners are all functionally one role. Differences between learner categories affect enrolment, payment, reporting, and administration only — every enrolled learner receives an identical learning experience: same course content, assessments, certificates, and learning tools. Corporate learners may additionally be grouped under an organisation for reporting purposes without altering their individual dashboard experience.

Anonymous / Public Visitor

May browse the catalogue, search programmes, view course details, read articles and resources, purchase books, verify certificates, submit consulting enquiries, request corporate training information, register interest, subscribe to newsletters, register for public events, and begin the enrolment process. An account becomes mandatory only at the point of purchase, enrolment, learner-only content access, or personalised services.

4.2 Role Permission Matrix (Summary)

 

4.3 Multi-Factor Authentication and Session Control

Optional multi-factor authentication for administrators and instructors at Phase One, extendable to mandatory in future phases.

Session management with the ability for users and administrators to view and revoke active sessions.

Automatic logout after configurable inactivity periods.

Age, consent, and safeguarding controls held in reserve for future admission of younger learners.

5. Public Website and Information Architecture

The public website must communicate international credibility, explain JGLC's value clearly, and move visitors naturally from discovery to enrolment.

5.1 Primary Navigation

Home  |  About JGLC  |  Professional Courses  |  Faculty  |  Mentorship  |  Corporate Learning  |  Consulting  |  Resource Library  |  Events  |  Insights  |  Verify Certificate  |  Contact  |  Sign In  |  Create Account

5.2 Core Public Pages

Homepage — value proposition, featured courses, learning benefits, learner outcomes, faculty highlights, institutional services, testimonials, FAQ, and enrolment calls to action, sequenced per the priorities in Section 2.3.

About pages — the Centre, vision, mission, values, leadership philosophy, founder profile, governance, and contact information.

Professional Courses catalogue — search, filters, sorting, pagination, featured courses, new courses, and coming-soon status.

Individual course landing pages — full qualification title, overview, outcomes, curriculum, instructor, duration, lesson count, language availability, assessment method, certificate information, fee, and enrolment button.

Faculty directory and individual faculty profiles — expertise, courses taught, approved professional biography.

Dedicated pages for mentorship, corporate learning, consulting, partnerships/affiliations, events, resources, testimonials, FAQ, policies, and contact.

Blog/Insights section — categories, authors, search, related articles, social sharing.

Public certificate-verification page with a clear route to learner support.

6. Learning Management System and Course Delivery

6.1 Delivery Modes

The primary learning model is self-paced: learners enrol at any time, begin learning immediately after payment, study on their own schedule, pause and resume freely, and complete courses without a fixed calendar. The platform must also support optional cohort-based delivery for programmes requiring live online classes, scheduled mentoring, group discussion, executive or corporate cohorts, or special certification cohorts. Each course independently supports self-paced, cohort-based, or a hybrid of both, configurable per course by an administrator.

6.2 Course Length and Configurability

There is no fixed or assumed course template. The system must handle everything from a short, few-lesson executive certificate to a comprehensive, many-module specialist programme. Administrators configure module count, lesson count, video duration, reading materials, downloads, assessments, assignments, practical projects, and final examinations independently per course.

6.3 Pricing

Every course carries independent pricing rather than fixed tiers. Administrators configure standard price, promotional price, early-bird pricing, corporate pricing, scholarship pricing, discount codes, and coupon campaigns per course. Course bundles, learning pathways, institutional licences, corporate subscriptions, and membership programmes are future enhancements and must not add complexity to the Phase One data model beyond ensuring extensibility.

6.4 Prerequisites and Lesson Sequencing

No course requires another course as a prerequisite — every Professional Certificate is fully standalone. Within a single course, administrators choose between Sequential Learning (lessons locked until the previous lesson is completed, recommended for structured academic programmes) and Open Learning (any lesson accessible at any time, appropriate for executive education and reference programmes). This mode is configurable per course.

6.5 Content Authoring and Ingestion

At launch, Yemi Adebanjo is the sole content developer, following an established production pipeline: course planning, curriculum development, lesson scripting, PowerPoint development, supporting materials, video recording, editing, quality review, then upload. The platform must support both individual lesson uploads and structured bulk upload of complete course content, across video, audio, PDF, Microsoft PowerPoint, Microsoft Word, downloadable resources, images, and approved embedded media. Content updates must not disrupt or reset existing learner progress.

6.6 Access Periods and Retake Policy

Access periods are configurable per course: lifetime access, fixed-duration access (e.g., 3, 6, or 12 months), corporate licence periods, or temporary promotional access. Assessment rules — maximum attempts, unlimited retakes, waiting periods, minimum pass mark, and whether a retake covers only failed sections or the entire course — are configurable per course. The institutional default favours mastery over penalty: learners may retake assessments until the required pass mark is achieved, unless a specific certification programme mandates stricter examination rules.

6.7 Learner Journey and Dashboard

Dashboard overview: enrolled courses, completion percentage, next lesson, deadlines, assessment status, mentorship sessions, announcements, and certificates.

My Courses: active, completed, expired, and saved courses.

Course workspace: curriculum sidebar, lesson status, notes, bookmarks, downloads, discussions, continue-learning button.

Cross-device progress saving with a clear record of completed videos, readings, activities, and assessments.

Personal notes attached to exact lessons or transcript timestamps, learner-only unless deliberately shared.

Calendar for live sessions, deadlines, and events in the learner's timezone.

Notification centre for announcements, feedback, reminders, payment notices, and certificate availability.

Downloadable/printable resources where permitted; protected content remains view-only.

6.8 Course Discovery, Wishlist and Checkout

Wishlist, save-for-later, recently viewed courses, and shareable course links.

Shopping cart and direct single-course checkout with clear fee, currency, and charge disclosure before payment.

Coupons, scholarships, sponsored enrolments, group purchases, complimentary access, payment plans (where approved), and administrator-created enrolments.

Automatic payment confirmation, receipt/invoice generation, failed-payment recovery, refund status, and finance reconciliation.

Terms, privacy, and refund-policy acceptance stored with date, user, and policy version.

Enrolment start/expiry dates, access extensions, and administrative suspension or reinstatement.

7. Video, Transcription and Caption System

Every recorded teaching video or audio lesson must support synchronized transcription. As a learner listens to Yemi Adebanjo or another facilitator, the corresponding words are highlighted or followed in the transcript in real time. The transcript exists to improve comprehension, accessibility, revision, and global use — it is a functional learning tool, not a decorative summary.

Time-coded transcript generation from every uploaded video or audio lesson, with speaker identification where more than one person is speaking.

Synchronized closed captions on the video player and a scrollable transcript alongside or below it.

Current-sentence highlighting during playback, with click-to-jump from any transcript line to the corresponding timestamp.

Transcript search that jumps directly to the matching timestamp.

Administrator/editor correction of names, terminology, Scripture references, quotations, and transcription errors before publication.

Support for standard caption/transcript formats (WebVTT, SRT) plus a clean readable transcript view.

Caption toggle, adjustable text size, adjustable playback speed, and adaptive video quality.

Audio-only playback where enabled, resume-from-last-position, picture-in-picture where supported, and keyboard-accessible controls.

Version control: an approved transcript is preserved per lesson and language — a regenerated transcript must never silently overwrite an edited, approved version.

Transcripts are searchable within the platform without being exposed to public search engines on protected content.

8. Multilingual and International Learning Experience

The platform is designed for learners beyond English-speaking countries, across both interface and learning content. Phase One prioritises English, French, Arabic, and Spanish; the architecture must allow additional languages to be activated later without rebuilding the platform.

Visible language selector on the public website, registration pages, and learner dashboard.

Translation of navigation, buttons, system messages, forms, emails, course descriptions, policies, and support content into each activated interface language.

Translation of approved English transcripts into French, Arabic, Spanish, and other enabled languages, preserving timestamps so translated captions remain synchronized with the original audio.

Learner choice of original-language captions, translated captions, or no captions, changeable without losing lesson position.

Original English audio retained unless a separately approved dubbed track is uploaded; translated captions/transcripts must never be presented as a replacement recording.

Translation workflow: machine draft, authorised review, correction, approval, publication, with administrator status control (draft / reviewed / approved).

Right-to-left page direction, typography, alignment, form behaviour, and navigation for Arabic.

Unicode-safe fonts and per-locale content storage so accents, Arabic script, and special characters render correctly.

Localised dates, timezones, numbers, and currency presentation, while authoritative payment and academic records remain consistent (Section 9.2).

English as a controlled fallback where content is not yet translated, with available languages clearly identified per course page.

Search functioning across activated languages, including translated titles, descriptions, and transcripts.

Language-specific email templates, certificates (where approved), policies, and support responses.

9. Payments, Financial Management and Reporting

9.1 Payment Gateway Requirements

The architecture must remain gateway-independent: capable of activating or replacing payment providers without major redevelopment, rather than being locked to a single vendor at the specification stage. The development company should recommend specific gateways based on reliability, regional coverage, transaction cost, and long-term scalability, covering both Nigerian and international learners.

Debit and credit cards, bank transfers where supported, international card payments.

Multiple concurrent payment gateways and multiple display currencies.

Secure payment confirmation, automatic enrolment on success, automatic receipt generation, payment history.

Refund management, promotional discount codes, coupons, scholarship enrolments, corporate invoicing, and offline payment approval where required.

9.2 Settlement Currency

Prices may display in multiple currencies for learner convenience, but all financial records, accounting reports, reconciliations, and administrative reporting use a single authoritative settlement currency: the Nigerian Naira (NGN). Currency conversion for display purposes must not affect the authoritative accounting record. The settlement currency itself must be changeable in a future phase without a data-model rebuild, in anticipation of international expansion.

9.3 Bookstore

The bookstore is a commercial sales module, distinct from the Digital Library, supporting both digital products (e-books, course manuals, study guides, leadership toolkits, research publications, workbooks, templates, frameworks, downloadable resources — available immediately after payment) and physical products (printed books, manuals, special editions, conference materials, future merchandise) with shipping address collection, delivery status, order tracking, shipping cost configuration, inventory management, and order management. At launch, inventory is limited to JGLC's and Yemi Adebanjo's own publications, with the data model supporting future approved third-party titles.

9.4 Digital Library

The Digital Library is an educational resource repository, not a sales channel. Access is governed by user permission, course enrolment, membership entitlement, or administrative approval rather than direct purchase. It supports articles, white papers, research publications, templates, worksheets, tools, reading materials, case studies, and reference documents, with public, registered-learner, course-specific, premium, and administrative access levels. The same underlying resource (e.g., a published book) may be referenced by both the Bookstore (individual purchase) and the Digital Library (bundled/entitled access) — the platform must support flexible per-resource licensing rules rather than treating each module as a closed silo.

9.5 Membership Programme (Future Phase)

A recurring paid membership tier — monthly/annual subscriptions unlocking premium Digital Library access, member-only webinars, event discounts, early access to new courses, discounted pricing, community benefits, and priority consulting access — is part of the long-term vision but is not required for Phase One. The database, permissions model, and billing architecture must nonetheless be designed so recurring subscriptions can be introduced later without structural rework.

9.6 Financial Reporting

Revenue by course, product, payment method, and learner category.

Daily, weekly, monthly, and annual reports.

Refund reports; discount and coupon reports; outstanding corporate invoices.

Bookstore sales reports (digital and physical, separately); Digital Library usage.

Tax-ready transaction exports and payment reconciliation reports, exportable in standard business/accounting formats.

10. Assessments, Certificates and Academic Records

10.1 Assessment Types and Rules

Quizzes, multiple-choice, true/false, short answer, essay, case analysis, reflective assignment, file upload, and practical project formats.

Question banks, randomisation, timers, attempt limits, pass marks, prerequisites, availability windows, and automatic saving.

Automatic grading for objective questions; facilitator grading with rubrics, comments, and uploaded feedback for subjective work.

Draft, submitted, returned, resubmitted, graded, passed, and failed status tracking.

Assessment moderation and controlled grade changes with reasons and audit history.

Academic-integrity declaration and space for future plagiarism-checking integration.

Configurable course completion based on required lesson progress, activities, assessment submission, and minimum score.

Learner result page showing scores, feedback, completion decision, and an appeal/support route, without exposing facilitator answer keys.

10.2 Certificates and Verification

Professional, downloadable PDF certificate generated only when all configured completion conditions are met and any required approval has been given.

Certificate displays the learner's verified name, full “Professional Certificate in…” title, issue date, unique certificate number, authorised signatures, and JGLC identity.

Secure QR code or verification link to a public page confirming validity, learner name, qualification title, and issue date, without exposing private academic details.

Certificate revocation, correction, and reissue through controlled administrative actions with a permanent audit trail.

Persistent learner academic records, assessment outcomes, completion history, and certificate status, even where course content is later updated.

Learner access to view/download all earned certificates from one dashboard, with a shareable secure verification link.

Administrative export of certificate registers and completion reports.

11. Mentorship, Live Learning, Community and Consulting

11.1 Discussion Forums

The platform supports both course-specific discussion forums and a platform-wide general community forum. Course forums are restricted to learners enrolled in that specific course plus assigned instructors and academic staff, and support topics, replies, threaded discussion, mentions, pinned posts, attachments where permitted, search, moderation, and instructor announcements. The General Community is open to all registered learners for leadership discussion, professional networking, general questions, institutional announcements, success stories, and collaboration, and complements rather than replaces course forums.

11.2 Messaging Model

Permitted: learner-to-instructor, instructor-to-learner, learner-to-support-officer, support-officer-to-learner, academic-administrator-to-learner, and administrator-to-instructor messaging. Peer-to-peer messaging between learners is not enabled in Phase One, to reduce spam, harassment, unwanted solicitation, and safeguarding risk; it may be introduced as an optional feature in a future phase.

11.3 Consulting and Appointment Booking

Consulting is a major JGLC service supporting both individuals and organisations, via two distinct workflows.

Individual Consulting

Self-service flow: view available consulting services, select a service, view available dates/times, book an appointment, pay where applicable, receive confirmation and reminders, and access meeting details for one-on-one or small-group sessions.

Organisational Consulting

Lead-generation and client-management flow rather than instant self-booking: organisations submit consulting requests, describe organisational needs, upload supporting documents, request proposals or quotations, and schedule discovery meetings.

11.4 Live Session Integration

The platform integrates with commonly used enterprise meeting services (Zoom, Google Meet, Microsoft Teams) with the specific provider selectable by administrators, supporting automatic meeting creation, calendar invitations, reminder emails, joining links, and attendance recording where supported by the chosen provider — allowing JGLC to change providers later without significant redevelopment.

11.5 Notifications

Phase One notification channels are email and in-platform notifications, covering enrolment, payment confirmation, assignment/examination reminders, course completion, certificate availability, event reminders, consulting appointments, administrative announcements, and system updates, with a retained notification history. SMS, push notifications, and messaging-app channels are future enhancements the architecture must accommodate without a notification-system redesign.

11.6 Events Management

Supports both free and paid events (webinars, masterclasses, conferences, workshops, public lectures, corporate training, networking events) from launch, with configurable free/paid registration, limited seating, waiting lists, registration deadlines, capacity, attendance tracking, confirmation and reminder emails, and certificate issuance where applicable.

11.7 Moderation and Community Governance

Authorised staff can edit or remove inappropriate content, pin and lock threads, review reported content, and suspend posting privileges where necessary. All moderation actions are recorded for accountability.

12. AI Assistant Requirements

12.1 Phase One Scope

Phase Note: Phase One ships an AI-ready architecture, not a full learner-facing AI assistant.

Phase One should not include a fully developed advanced AI assistant. The initial platform is built with an AI-ready architecture, with only limited, manageable AI capabilities introduced if they fit within available development resources:

Intelligent course search.

Basic course recommendation.

Platform navigation assistance.

Frequently Asked Questions support.

Structured storage of course content, transcripts, learning resources, and metadata in a format that can later support an AI knowledge system.

12.2 AI-Ready Architecture Requirements (Phase One, Mandatory)

Structured storage of course content, searchable transcripts, lesson-level metadata, and course tags/categories.

Secure API access and role-based AI permissions.

AI interaction logging, content version control, and links between any future AI response and its approved source material.

Ability to connect to and later replace an approved AI service provider without rebuilding the LMS.

Usage monitoring, cost controls, consent and privacy controls.

Ability to enable or disable AI features by course, user role, or account.

12.3 Future Learner-Facing AI Assistant

The long-term vision includes an AI assistant that answers course-content questions, explains difficult concepts, summarises lessons, generates practice questions, recommends courses, helps locate resources, guides platform navigation, suggests next steps, and supports multilingual assistance — grounded primarily in Jolax's own approved content (course materials, transcripts, Yemi Adebanjo's frameworks, approved publications, resources, and policies) via retrieval-based AI, rather than functioning as an unrestricted general-purpose chatbot. Where the approved content lacks a reliable answer, the assistant must state that plainly rather than inventing information. The assistant must never complete graded assignments, examinations, or projects, and must be automatically disabled during timed or restricted examinations.

12.4 Future Administrative and Instructor AI Support

Future capabilities may include drafting course descriptions, suggesting learning outcomes, generating draft quiz questions, producing lesson summaries, assisting transcript correction and subtitle generation, tagging resources, and drafting support responses. All AI-generated academic or communication content must remain in draft form pending human review and approval; the AI must never publish content, results, or official communication automatically.

12.5 Future Development Sequencing

Future Phase One: course-content Q&A assistant, lesson summaries, study guidance, practice-question generation, course/resource recommendations, multilingual learning assistance.

Future Phase Two: personalised learning pathways, learning-difficulty detection, revision recommendations from assessment performance, instructor/administrator authoring assistance, advanced transcript correction and translation, corporate learning recommendations.

Future Phase Three: deeper integration with Yemi Adebanjo's leadership frameworks, advanced learner progress analysis, personalised leadership-development guidance, institutional knowledge assistant, voice interaction, expanded analytics.

Every future AI capability remains subject to human oversight, academic-integrity controls, privacy requirements, and institutional approval.

13. Instructor, Academic and Administrative Operations

13.1 Instructor Dashboard and Authoring

Dashboard for assigned courses, learners, announcements, discussions, live sessions, submissions, grading, and engagement reports.

Authoring workflow for sections, modules, lessons, video, audio, transcript, translations, readings, activities, and assessments.

Preview-as-learner before publication.

Editorial/academic approval workflow: draft, review, correction, approval, publication.

Version control or change history for course text, assessments, transcripts, and translations.

Cohorts with independent dates, facilitators, announcements, live sessions, and reporting while sharing the same core course content.

Instructor permissions restricted to assigned responsibilities unless broader access is expressly granted.

13.2 Administration, Finance and Reporting

Administrative dashboard: registrations, active learners, enrolments, revenue, outstanding payments, completion, assessment workload, certificates, support issues, and content awaiting approval.

Full management of users, roles, courses, cohorts, lessons, assessments, certificates, events, resources, coupons, scholarships, and announcements.

Payment transaction register, gateway references, receipts, refunds, reconciliation status, and finance exports.

Reports filterable by date, course, cohort, country, language, instructor, enrolment source, payment status, completion, and assessment result.

CSV/spreadsheet exports for authorised administrators and printable management summaries.

Configurable platform settings: languages, currencies, email templates, certificate templates, completion rules, file limits, notification schedules.

Immutable or protected audit logs for role changes, grade changes, certificate actions, refunds, and content publication.

13.3 Publishing and Content Controls

Draft, review, scheduled, published, closed, and archived course statuses.

Bulk import/export of course records without ever dropping the full qualification-name prefix.

Cohort creation, learner enrolment, payment reconciliation, progress tracking, assessment moderation, and certificate approval.

Ability to publish developed courses first while retaining the rest of the catalogue as planned or hidden records.

Audit trail for changes to grades, completion status, certificate data, fees, and course content.

14. Corporate Learning, Partnerships and Affiliation Readiness

Corporate learning is treated as a core, strategic capability rather than a future add-on, reflecting its role as a Year One revenue stream.

Corporate enquiry and proposal-request forms linked to an administrative pipeline.

Organisation accounts with authorised coordinators, sponsored learner lists, bulk enrolment, and organisation-specific reports.

Private or customised cohorts using selected JGLC courses, dates, facilitators, and approved organisation branding.

Partnership and affiliation information pages, application/enquiry forms, and document submission where approved.

Sponsoring-organisation tracking on each authorised enrolment without altering the individual learner's academic record.

Completion and participation reports suitable for organisations, while protecting individual learner privacy.

15. Non-Functional Requirements

15.1 Security

HTTPS everywhere; secure password hashing; protected secrets; input validation; output encoding; CSRF protection; secure cookies; rate limiting.

Server-side role-based access control — never enforced merely by hiding buttons in the browser.

Encryption of sensitive data in transit, appropriate protection of sensitive stored data; raw payment-card details never stored on JGLC servers.

Multi-factor authentication for administrators (Phase One, optional); session management with active-session revocation; automatic logout after inactivity.

Audit logs, login monitoring, failed-login protection, rate limiting.

Malware-scanned uploads, restricted file type/size, unguessable protected media links, prevention of unauthorised direct access.

Defined retention periods for account, financial, academic, transcript, support, and audit records; preservation of records that must remain verifiable.

15.2 Data Protection and Privacy

Phase One complies with the Nigeria Data Protection Act (NDPA) and Nigerian Data Protection Regulation (NDPR), while adopting internationally recognised privacy and security principles so that future compliance with GDPR and comparable regimes can be achieved without major redevelopment as the institution expands internationally.

User consent management; cookie consent management.

Secure storage and encryption of personal data.

Data retention controls and secure deletion procedures.

Privacy policy management and separation of public verification data from confidential profile, payment, assessment, and support data.

15.3 Performance and Reliability

Target production availability: 99.9% uptime, excluding scheduled and communicated maintenance windows.

Fast page loading, efficient video streaming, optimized database queries, responsive dashboards, fast multilingual search, efficient downloads, minimal buffering.

Caching, content-delivery network usage, image optimisation, and efficient database indexing.

Progress preservation during temporary connection loss; prevention of duplicate submissions or payments on retry.

Automated scheduled backups, secure off-site storage, tested database and file recovery procedures, disaster-recovery documentation.

15.4 Scalability

Modular architecture allowing independent expansion of major components — additional instructors, administrators, corporate portals, enterprise clients, organisations, countries, languages, AI services, library size, video storage, and reporting — without full redesign at any growth stage, sized against the Year One and Year Two–Three targets in Section 1.3.

15.5 Accessibility and Mobile Experience

Responsive design for mobile, tablet, laptop, and desktop; Phase One is a web application, not a native mobile application.

WCAG 2.2 AA practices where reasonably achievable: keyboard access, visible focus, labelled controls, sufficient colour contrast, alt text, semantic structure.

Captions and transcripts for recorded lessons; accessible assessment forms; corrective error messaging.

Adaptive video streaming, selectable quality, efficient image formats, lazy loading, usability on slower connections; no large mandatory downloads before a learner can read text, view a transcript, or continue an assessment.

15.6 Search, SEO and Discoverability

Clean URLs, titles, descriptions, canonical links, structured data, sitemap, and controlled robots rules for public pages.

Protected lessons, transcripts, assessments, and learner pages excluded from public indexing.

Fast, relevant course and transcript search across all supported languages.

Friendly error pages, maintenance mode, and status communication for significant outages.

Separate development, testing, and production environments; mandatory acceptance testing before production release.

16. Technical Architecture Recommendations and Ownership Boundaries

16.1 Recommended Architecture Shape

Laravel, mysql, Inertiajs (jsx)

16.2 Required Integration Points

Payment gateway integration with verified webhooks, idempotent processing, and reconciliation (gateway-independent per Section 9.1).

Email delivery service with domain authentication, delivery logs, and retry handling.

Speech-to-text service producing time-coded transcripts, followed by human editing and approval controls.

Translation service preserving caption timestamps, followed by language review and approval.

Video processing for multiple streaming qualities, captions, thumbnails, and protected playback.

Privacy-respecting analytics and product measurement without exposing confidential academic content.

Live-meeting service integration (Zoom / Google Meet / Microsoft Teams), administrator-selectable.

All third-party services, recurring costs, usage limits, data locations, and ownership arrangements must be documented and approved before adoption.

16.3 Ownership, Documentation and Handover

JGLC must own or control the domain, hosting account, source-code repository, database, storage, payment account, email service, analytics account, and all production credentials.

Developer delivers source code, database schema, environment-variable template, deployment instructions, backup/restoration guide, administrator guide, and integration documentation.

A staging environment for review and a formal acceptance checklist are required before production launch.

Designated JGLC administrators are trained to create courses, upload lessons, correct transcripts, approve translations, manage learners, reconcile payments, grade work, issue certificates, and run reports.

Warranty, maintenance, support-response, update, security-patch, and future-development arrangements must be stated clearly by the development company as part of their proposal.

No proprietary dependency or contractor-controlled account may prevent JGLC from operating or transferring the platform.

17. Delivery Phases and Roadmap

17.1 Phase One — Core Learning Ecosystem

Phase One delivers the complete core learning ecosystem required to launch and operate JGLC as a credible institution:

Public website and institutional identity (Sections 2, 5).

Learning Management System, standalone course catalogue, and qualification naming rule (Sections 3, 6).

Student and administrator dashboards (Sections 6.7, 13).

Professional certificate management, assessments, and verification (Section 10).

Course delivery — self-paced, cohort, and hybrid (Section 6.1).

Payment integration, bookstore, and digital library (Section 9).

AI-ready architecture with limited Phase One AI features (Section 12.1–12.2).

Live transcription and synchronized captioning (Section 7).

Multilingual support — English, French, Arabic, Spanish (Section 8).

Consulting booking — individual and organisational workflows (Section 11.3).

Analytics dashboard covering course performance, learner engagement, and business growth (Section 15 context, dashboard per Section 13.2).

Security framework and data-protection compliance (Section 15.1–15.2).

17.2 Future Phases

Advanced AI features (learner-facing assistant and beyond — Section 12.3–12.5).

Corporate learning portals and enterprise client dashboards, expanded beyond the Phase One baseline in Section 14.

Expanded analytics and additional language support beyond the initial four.

Government and institutional learning solutions; advanced automation; additional integrations.

Peer-to-peer learner messaging (Section 11.2).

Membership programme and recurring subscriptions (Section 9.5).

Course bundles, learning pathways, and institutional licensing (Section 6.3).

17.3 Delivery Sequence

Discovery and specification confirmation: sitemap, user roles, workflows, data model, integrations, and acceptance criteria.

User experience and interface design: wireframes, responsive screens, design system, approved prototype.

Core development: public website, accounts, catalogue, checkout, learning workspace, administration, and reporting.

Learning intelligence development: transcription, synchronized captions, multilingual translation workflow, assessment, and certification.

Institutional features: mentorship, community, resource library, events, corporate learning, and partnership functions.

Content configuration: creation of the 231 approved course records, with the three priority courses (Foundations of Responsible Leadership; Leadership Philosophy and Theoretical Traditions; Leadership Identity and Purpose Assignment) configured first for publication.

Quality assurance: functional, security, accessibility, translation, Arabic right-to-left, payment, performance, and cross-device testing.

Training, documentation, production launch, warranty support, and monitored stabilisation.

18. Acceptance Criteria

The following checklist constitutes the formal acceptance basis for Phase One sign-off:

The approved name, abbreviation, and tagline are consistent across the platform.

Schools are removed as the primary public structure; “Professional Courses” is the main catalogue.

All 231 official course titles begin with “Professional Certificate in.”

Course titles remain identical from catalogue through certificate issuance.

Each course can be registered for, paid for, studied, assessed, and certified independently.

Thematic fields behave only as filters or internal classification tags.

“Leadership Discernment and Situational Sensitivity” exists as a separate, independent course record.

Prohibited technology, church-growth, church-department, and separate personal-theory courses are absent.

Recorded video and audio lessons provide editable, time-coded, synchronized transcripts and captions.

English, French, Arabic, and Spanish interface and learning-content workflows function correctly.

Arabic pages, forms, transcripts, and navigation display correctly right to left.

Learners can search a transcript and jump directly to the matching lesson timestamp.

Payments, receipts, enrolments, and finance reconciliation work correctly for approved local and international methods, settling in Nigerian Naira.

Assessment rules, grading, moderation, completion, and certificate issuance pass end-to-end testing.

Certificate verification works without exposing confidential learner data.

Public pages are indexable while protected lessons, transcripts, assessments, and dashboards are not.

Role permissions (all seven roles), audit logs, backups, restoration, security controls, and privacy workflows are tested.

A complete end-to-end test has passed on desktop, tablet, and mobile-responsive layouts.

JGLC has received administrator training, source code, credentials, deployment documentation, and handover materials.

AI-ready architecture requirements (Section 12.2) are demonstrably in place even where full AI features are deferred.

Appendix A: Complete Professional Certificate Course Catalogue

The full catalogue comprises 231 independently standalone Professional Certificate qualifications, organised below under fourteen thematic catalogue fields used solely for discoverability and administration. Thematic fields are filters, not schools, and carry no compulsory sequence, prerequisite, or group qualification. Every title below is prefixed, stored, and displayed in full as “Professional Certificate in [Title]” across the catalogue, checkout, dashboard, transcript, and certificate.

Leadership Foundations and Intellectual Practice (16)

Professional Certificate in Foundations of Responsible Leadership  •  Professional Certificate in Leadership Philosophy and Theoretical Traditions  •  Professional Certificate in Leadership Identity and Purpose Assignment  •  Professional Certificate in Authority, Influence and Leadership Legitimacy  •  Professional Certificate in Leadership Judgement and Practical Wisdom  •  Professional Certificate in Values, Convictions and Leadership Decisions  •  Professional Certificate in Transformational Leadership and Institutional Renewal  •  Professional Certificate in Contextual Leadership and Situational Response  •  Professional Certificate in Leadership Discernment and Situational Sensitivity  •  Professional Certificate in Service-Centred Leadership and Institutional Responsibility  •  Professional Certificate in Strategic Leadership and Organisational Direction  •  Professional Certificate in Leadership Competence and Executive Effectiveness  •  Professional Certificate in Leadership Accountability and Responsible Stewardship  •  Professional Certificate in Leadership Maturity and Developmental Progression  •  Professional Certificate in Leadership Failure, Recovery and Reinvention  •  Professional Certificate in Temporary Leadership and Institutional Stewardship

Personal Leadership and Human Understanding (15)

Professional Certificate in Personal Governance and Leadership Discipline  •  Professional Certificate in Emotional Intelligence and Relational Leadership  •  Professional Certificate in Behavioural Intelligence and Human Understanding  •  Professional Certificate in Executive Self-Awareness and Reflective Practice  •  Professional Certificate in Leadership Courage and Responsible Confidence  •  Professional Certificate in Resilience, Pressure and Leadership Endurance  •  Professional Certificate in Critical Reasoning and Leadership Decisions  •  Professional Certificate in Creative Problem-Solving and Practical Innovation  •  Professional Certificate in Priority Discipline and Executive Productivity  •  Professional Certificate in Personal Credibility and Leadership Reputation  •  Professional Certificate in Purpose Clarity and Personal Direction  •  Professional Certificate in Learning Agility and Leadership Growth  •  Professional Certificate in Leadership Boundaries and Sustainable Service  •  Professional Certificate in Power, Ego and Leadership Self-Control  •  Professional Certificate in Inner Stability and Consistent Leadership

People Leadership and Workforce Development (20)

Professional Certificate in People Leadership and Workforce Responsibility  •  Professional Certificate in Team Architecture and Collective Performance  •  Professional Certificate in Talent Discernment and Strategic Placement  •  Professional Certificate in Workforce Motivation, Recognition and Commitment  •  Professional Certificate in Delegated Authority and Employee Empowerment  •  Professional Certificate in Performance Development and Corrective Coaching  •  Professional Certificate in Employee Engagement and Organisational Belonging  •  Professional Certificate in Managing Underperformance and Difficult Workplace Behaviour  •  Professional Certificate in Workplace Discipline and Restorative Correction  •  Professional Certificate in Trust Formation and Psychological Safety  •  Professional Certificate in Volunteer Workforce Leadership  •  Professional Certificate in Multigenerational Workforce Management  •  Professional Certificate in Secure Leadership and Talent Release  •  Professional Certificate in Leadership Multiplication and People Development  •  Professional Certificate in Loyalty Systems and Organisational Commitment  •  Professional Certificate in Betrayal Intelligence and Leadership Preparedness  •  Professional Certificate in Ethical Loyalty and Responsible Independence  •  Professional Certificate in Talent Retention, Separation and Organisational Stability  •  Professional Certificate in Workforce Conflict and Relationship Repair  •  Professional Certificate in People Placement and Functional Alignment

Management, Administration and Organisational Architecture (30)

Professional Certificate in Management Principles and Organisational Practice  •  Professional Certificate in Administrative Leadership and Institutional Coordination  •  Professional Certificate in Supervisory Leadership and Frontline Management  •  Professional Certificate in Executive Administration and Decision Support  •  Professional Certificate in Management Control and Operational Accountability  •  Professional Certificate in Workplace Systems and Administrative Efficiency  •  Professional Certificate in Standard Operating Procedures and Process Discipline  •  Professional Certificate in Policy Architecture and Organisational Implementation  •  Professional Certificate in Institutional Records and Organisational Memory  •  Professional Certificate in Resource Allocation and Operational Stewardship  •  Professional Certificate in Service Operations and Delivery Management  •  Professional Certificate in Executive Reporting and Management Information  •  Professional Certificate in Organisational Design and Structural Development  •  Professional Certificate in Institution Building and Institutional Continuity  •  Professional Certificate in Systems Thinking and Organisational Interdependence  •  Professional Certificate in Reporting Structures and Authority Relationships  •  Professional Certificate in Responsibility Architecture and Role Accountability  •  Professional Certificate in Organisational Culture Formation and Alignment  •  Professional Certificate in Workflow Architecture and Process Improvement  •  Professional Certificate in Departmental Design and Functional Coordination  •  Professional Certificate in Organisational Diagnosis and Structural Assessment  •  Professional Certificate in Institutional Growth and Structural Scaling  •  Professional Certificate in Organisational Restructuring and Functional Realignment  •  Professional Certificate in Decision Rights and Authority Distribution  •  Professional Certificate in Founder-Led Organisation Development  •  Professional Certificate in Institutional Identity and Organisational Reputation  •  Professional Certificate in Organisational Dependency and Institutional Risk  •  Professional Certificate in Founder Detachment and Organisational Independence  •  Professional Certificate in Structural Leadership for Emerging Organisations  •  Professional Certificate in Management Consulting and Organisational Advisory Practice

Strategy, Performance and Execution (15)

Professional Certificate in Strategic Planning and Institutional Direction  •  Professional Certificate in Strategy Formulation and Organisational Positioning  •  Professional Certificate in Strategy Execution and Performance Delivery  •  Professional Certificate in Vision Architecture and Institutional Alignment  •  Professional Certificate in Mission, Mandate and Organisational Purpose  •  Professional Certificate in Strategic Intelligence and Environmental Interpretation  •  Professional Certificate in Scenario Planning and Institutional Preparedness  •  Professional Certificate in Organisational Expansion and Strategic Growth  •  Professional Certificate in Strategic Priorities and Resource Deployment  •  Professional Certificate in Institutional Partnerships and Strategic Alliances  •  Professional Certificate in Execution Discipline and Organisational Follow-Through  •  Professional Certificate in Performance Measurement and Strategic Accountability  •  Professional Certificate in Institutional Roadmapping and Long-Term Development  •  Professional Certificate in Organisational Renewal and Strategic Reinvention  •  Professional Certificate in Implementation Leadership and Delivery Assurance

Governance, Ethics and Institutional Accountability (25)

Professional Certificate in Governance Architecture and Institutional Accountability  •  Professional Certificate in Corporate Governance and Board Effectiveness  •  Professional Certificate in Board Composition and Governance Responsibility  •  Professional Certificate in Boardroom Judgement and Collective Decision-Making  •  Professional Certificate in Board–Management Boundaries and Executive Relations  •  Professional Certificate in Governance Policy and Institutional Oversight  •  Professional Certificate in Board Evaluation and Governance Renewal  •  Professional Certificate in Risk Governance and Institutional Assurance  •  Professional Certificate in Stakeholder Governance and Institutional Legitimacy  •  Professional Certificate in Founder Governance and Institutional Independence  •  Professional Certificate in Nonprofit Governance and Trustee Responsibility  •  Professional Certificate in Association Governance and Membership Accountability  •  Professional Certificate in Ethical Leadership and Moral Decision-Making  •  Professional Certificate in Character, Integrity and Leadership Trust  •  Professional Certificate in Professional Conduct and Workplace Ethics  •  Professional Certificate in Conflict of Interest and Divided Loyalty  •  Professional Certificate in Transparency and Institutional Credibility  •  Professional Certificate in Power, Privilege and Responsible Authority  •  Professional Certificate in Integrity Systems and Corruption Prevention  •  Professional Certificate in Confidentiality, Discretion and Information Responsibility  •  Professional Certificate in Financial Integrity and Resource Accountability  •  Professional Certificate in Professional Boundaries and Abuse Prevention  •  Professional Certificate in Safeguarding and Institutional Duty of Care  •  Professional Certificate in Leadership Correction and Restorative Accountability  •  Professional Certificate in Reputation Ethics and Public Responsibility

Communication, Public Leadership and Influence (15)

Professional Certificate in Executive Communication and Leadership Influence  •  Professional Certificate in Workplace Communication and Professional Relationships  •  Professional Certificate in Executive Writing and Institutional Messaging  •  Professional Certificate in Public Speaking and Professional Presentation  •  Professional Certificate in Strategic Storytelling and Organisational Meaning  •  Professional Certificate in Persuasive Communication and Ethical Influence  •  Professional Certificate in Listening, Interpretation and Leadership Understanding  •  Professional Certificate in Difficult Conversations and Constructive Feedback  •  Professional Certificate in Crisis Communication and Public Confidence  •  Professional Certificate in Media Engagement and Institutional Representation  •  Professional Certificate in Cross-Cultural Communication and Relational Intelligence  •  Professional Certificate in Internal Communication and Workforce Alignment  •  Professional Certificate in Platform Stewardship and Stage Responsibility  •  Professional Certificate in Leadership Protocol and Public Conduct  •  Professional Certificate in Facilitation and Collaborative Dialogue

Negotiation, Stakeholder Relations and Conflict Resolution (17)

Professional Certificate in Negotiation Architecture and Deal Preparation  •  Professional Certificate in Strategic Negotiation and Executive Bargaining  •  Professional Certificate in Contract Negotiation and Commercial Understanding  •  Professional Certificate in Workplace Negotiation and Professional Advocacy  •  Professional Certificate in Stakeholder Intelligence and Strategic Engagement  •  Professional Certificate in Partnership Negotiation and Alliance Formation  •  Professional Certificate in Cross-Cultural Negotiation and Relationship Preservation  •  Professional Certificate in Power Dynamics and Negotiating Leverage  •  Professional Certificate in Consensus Building and Multi-Party Agreements  •  Professional Certificate in Negotiation Ethics and Sustainable Agreements  •  Professional Certificate in Influence Beyond Positional Authority  •  Professional Certificate in Institutional Diplomacy and Strategic Relations  •  Professional Certificate in Conflict Diagnosis and Workplace Resolution  •  Professional Certificate in Mediation, Reconciliation and Relationship Repair  •  Professional Certificate in Grievance Resolution and Workplace Justice  •  Professional Certificate in Conflict Prevention and Organisational Stability  •  Professional Certificate in Leadership in Divided and Resistant Environments

Change, Crisis and Organisational Recovery (10)

Professional Certificate in Change Leadership and Institutional Transformation  •  Professional Certificate in Workforce Transition and Change Adoption  •  Professional Certificate in Innovation Culture and Organisational Renewal  •  Professional Certificate in Organisational Learning and Knowledge Continuity  •  Professional Certificate in Institutional Agility and Adaptive Response  •  Professional Certificate in Crisis Leadership and Organisational Response  •  Professional Certificate in Business Continuity and Institutional Resilience  •  Professional Certificate in Reputation Crisis and Organisational Recovery  •  Professional Certificate in Post-Crisis Renewal and Institutional Restoration  •  Professional Certificate in Turnaround Leadership and Organisational Stabilisation

Project, Programme and Event Leadership (10)

Professional Certificate in Project Leadership and Delivery Management  •  Professional Certificate in Project Planning and Implementation Control  •  Professional Certificate in Project Monitoring and Quality Assurance  •  Professional Certificate in Programme Leadership and Strategic Coordination  •  Professional Certificate in Project Risk and Issue Management  •  Professional Certificate in Project Budgeting and Resource Accountability  •  Professional Certificate in Project Team and Stakeholder Coordination  •  Professional Certificate in Project Recovery and Delivery Realignment  •  Professional Certificate in Event Strategy and Operational Delivery  •  Professional Certificate in Project Governance and Executive Sponsorship

Entrepreneurship, Business and Consulting (20)

Professional Certificate in Entrepreneurial Leadership and Venture Formation  •  Professional Certificate in Enterprise Leadership and Business Management  •  Professional Certificate in Startup Structure and Organisational Formation  •  Professional Certificate in Small Business Growth and Professionalisation  •  Professional Certificate in Founder Leadership and Enterprise Transition  •  Professional Certificate in Market Positioning and Business Development  •  Professional Certificate in Customer Experience and Service Leadership  •  Professional Certificate in Sales Leadership and Revenue Performance  •  Professional Certificate in Brand Leadership and Institutional Positioning  •  Professional Certificate in Business Partnership and Co-Founder Governance  •  Professional Certificate in Family Enterprise Leadership and Generational Transition  •  Professional Certificate in Social Enterprise and Community Impact  •  Professional Certificate in Business Resilience and Operational Stability  •  Professional Certificate in Business Systems and Operational Scaling  •  Professional Certificate in Professional Services Leadership  •  Professional Certificate in Consulting Practice and Client Stewardship  •  Professional Certificate in Business Turnaround and Enterprise Recovery  •  Professional Certificate in Ethical Enterprise and Responsible Business  •  Professional Certificate in Marketplace Influence and Professional Leadership  •  Professional Certificate in Resource Mobilisation and Institutional Sustainability

Mentoring, Coaching, Training and Succession (12)

Professional Certificate in Leadership Mentoring and Developmental Guidance  •  Professional Certificate in Executive Coaching and Performance Transformation  •  Professional Certificate in Coaching Conversations and Behavioural Change  •  Professional Certificate in Mentorship Systems and Programme Administration  •  Professional Certificate in Leadership Pipeline and Successor Preparation  •  Professional Certificate in Executive Handover and Institutional Continuity  •  Professional Certificate in Intergenerational Leadership and Knowledge Transfer  •  Professional Certificate in Training Design and Adult Learning Practice  •  Professional Certificate in Facilitation and Professional Instruction  •  Professional Certificate in Curriculum Architecture and Learning Development  •  Professional Certificate in Coaching Ethics and Developmental Boundaries  •  Professional Certificate in Leadership Exit and Legacy Preservation

Church, Ministry and Kingdom Leadership (26)

Professional Certificate in Biblical Foundations of Leadership and Governance  •  Professional Certificate in Spiritual Leadership and Personal Formation  •  Professional Certificate in Pastoral Stewardship and Congregational Responsibility  •  Professional Certificate in Ministry Administration and Institutional Order  •  Professional Certificate in Ecclesiastical Governance and Leadership Accountability  •  Professional Certificate in Ministerial Ethics and Spiritual Integrity  •  Professional Certificate in Spiritual Authority and Responsible Leadership  •  Professional Certificate in Church Workforce and Volunteer Stewardship  •  Professional Certificate in Ministry Team Leadership and Service Coordination  •  Professional Certificate in Church Planting and Institutional Establishment  •  Professional Certificate in Ministry Policy and Operational Structure  •  Professional Certificate in Church Finance and Kingdom Stewardship  •  Professional Certificate in Congregational Integration and Membership Responsibility  •  Professional Certificate in Church Boards and Trustee Governance  •  Professional Certificate in Pastoral Succession and Ministry Continuity  •  Professional Certificate in Church Crisis Leadership and Congregational Stability  •  Professional Certificate in Kingdom Leadership and Societal Responsibility  •  Professional Certificate in Kingdom Governance and Divine Stewardship  •  Professional Certificate in Kingdom Culture and Leadership Formation  •  Professional Certificate in Kingdom Ethics and Righteous Administration  •  Professional Certificate in Kingdom Enterprise and Marketplace Stewardship  •  Professional Certificate in Kingdom Diplomacy and Institutional Engagement  •  Professional Certificate in Kingdom Institution Building and Generational Impact  •  Professional Certificate in Kingdom Leadership in Society  •  Professional Certificate in Spiritual Discernment and Leadership Judgement  •  Professional Certificate in Ministry Legacy and Generational Transfer

Total catalogue count: 231 qualifications.

Appendix B: Immediate Development Priorities

Establish the approved institutional identity and responsive design system.

Build the professional course catalogue and course-based navigation.

Implement the full qualification naming rule across every interface and document.

Create the 231 course records from the approved catalogue, with publication status controlled by the administrator.

Prioritise the courses whose materials are already in development: Professional Certificate in Foundations of Responsible Leadership; Professional Certificate in Leadership Philosophy and Theoretical Traditions; and Professional Certificate in Leadership Identity and Purpose Assignment.

Test enrolment, payment, lesson progress, assessment, certificate generation, and public certificate verification end to end.