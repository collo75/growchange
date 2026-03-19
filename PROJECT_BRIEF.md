# Project Brief: GrowChangeStriveThrive — Psychology Practice Platform

## Overview

This document is the master project brief for building a comprehensive clinical platform for a counselling psychology practice. The platform will replace an existing WordPress informational website and evolve into a full clinical and business management system for autism assessments and ongoing counselling services.

**Practice:** GrowChangeStriveThrive
**Practitioner:** Loraine Dryden — Registered Counselling Psychologist
**Location:** 40 Court Road, Malvern, Worcestershire, WR14 3BP, United Kingdom
**Current website:** Basic WordPress site (Home page + Contact page)
**Contact:** loraine.dryden@gmail.com | +44 749 836 0066
**Hours:** Monday to Thursday, Afternoon & Early Evening
**Services:** In-person (Malvern) and Online (countrywide)

---

## First Steps for Claude Code

When starting this project, do the following immediately:

1. **Create a `CLAUDE.md` file** in the project root. This is your persistent memory for the project. It should contain:
   - A summary of the tech stack
   - Key architectural decisions made so far
   - The current phase being worked on
   - Any conventions or patterns established during development
   - A reference to this document: `docs/PROJECT_PLAN.md`

2. **Create a `docs/` directory** and save this brief as `docs/PROJECT_PLAN.md`. This is the living master plan. Update it as decisions are made, phases are completed, or requirements change.

3. **Initialize the Next.js project** with the tech stack defined below.

---

## Tech Stack

| Layer | Technology | Notes |
|-------|-----------|-------|
| Frontend | Next.js (App Router) | React-based, SSR/SSG |
| Styling | Tailwind CSS | Custom theme matching existing brand |
| CMS | Sanity | Headless CMS for blog posts & marketing pages |
| Database | Supabase | PostgreSQL with Row Level Security (RLS) |
| Authentication | Supabase Auth | For practitioner dashboard access |
| Payments | Stripe | Invoice generation, payment links, webhook tracking |
| Communications | Twilio | WhatsApp (preferred), SMS (fallback), Email |
| AI | Anthropic Claude API | Report generation (Phase 5) |
| Video | Zoom (HIPAA tier) | External integration, not embedded (Phase 6, optional) |
| Hosting | Vercel | Next.js deployment, preview URLs for development |
| Domain | Existing domain (switch from WordPress when ready) | Use Vercel preview URL during development |

---

## Design System

The new platform must match the look and feel of the existing WordPress website. Below is the design language extracted from the current site.

### Color Palette

| Role | Color | Hex (approximate) | Usage |
|------|-------|-------------------|-------|
| Primary | Soft teal/turquoise | `#5BBEC9` | Header bar, CTA buttons, accent sections, links |
| Primary dark | Deeper teal | `#4A9BA5` | Button hover states, active nav |
| Background | White | `#FFFFFF` | Main page background |
| Text primary | Dark grey | `#333333` | Headings |
| Text body | Medium grey | `#666666` | Body copy — intentionally soft, not harsh black |
| Text light | Light grey | `#999999` | Secondary/meta text |
| Accent background | Very light grey | `#F5F5F5` | Alternating sections |
| Footer background | White/very light grey | `#FAFAFA` | Footer area |

### Typography

- **Font family:** Clean sans-serif (use Inter or Open Sans — closest to the current site's feel)
- **Headings:** Light to normal weight, elegant, not heavy. Large sizes with generous spacing.
- **Body text:** Regular weight, medium grey color, comfortable reading size (16px base)
- **Quotes/hero text:** White on teal background, selective bold for emphasis on key words
- **Navigation:** Clean, minimal, uppercase for utility bar items

### Layout Patterns

- **Generous whitespace** throughout — content never feels cramped
- **Max content width:** ~1200px, centered
- **Hero section:** Full-width background image with text overlay and CTA buttons
- **Service cards:** Grid layout (4 columns on desktop), image + title + description + "Learn More" link
- **Content sections:** Alternating text-left/image-right and image-left/text-right layouts
- **Three-column feature blocks** below the hero (teal left panel, white center, light teal right)
- **Footer:** Multi-column — logo + tagline, address, contact info, quick links
- **Utility bar:** Top bar with hours, location, email (small text, light background)

### Brand Elements

- **Logo:** "grow · change · strive · thrive" text with butterfly motif between words
- **Circular logo variant:** Used in footer — butterfly in center with words around the circle
- **Butterfly imagery:** Recurring theme — hero image features a blue butterfly, logo uses butterfly
- **Nature imagery:** Daisies, flowers, greenery — warm and organic feel
- **Inspirational quotes:** Viktor Frankl quote on hero, Dr. Seuss quote in feature block

### Buttons

- **Primary CTA (filled):** Teal background, white text, rounded corners (e.g., "BOOK AN APPOINTMENT")
- **Secondary CTA (outline):** White background, dark border, dark text (e.g., "BOOK NOW" on hero)
- **Text links:** Teal color with arrow/chevron (e.g., "LEARN MORE >")

### Overall Feel

Warm, professional but approachable. Nature-inspired. Not clinical or cold. The site should feel like a safe, welcoming space. Think "therapist's comfortable office" not "hospital waiting room."

---

## Phased Development Plan

### Phase 1: Website & Public Presence

**Goal:** Replace the WordPress site with a Next.js site that matches the existing design, adds Sanity CMS for content management, and includes a contact/inquiry form.

**Pages to build:**

1. **Home page** — matching current layout:
   - Utility bar (hours, location, email)
   - Navigation (logo, nav links, phone number, "Book an Appointment" CTA)
   - Hero section with background image, quote, "About Me" and "Book Now" buttons
   - Three-column feature section (quote/philosophy, mental health difficulties, developing strengths)
   - Therapies & Treatments grid (4 service cards with images)
   - About Me section (photo of Loraine, bio text, approach description)
   - Online Therapy section (text + laptop image)
   - Fees section (session info + pricing)
   - Contact/Map section (address, email, phone, embedded Google Map)
   - Footer (logo, address, contact, quick links, copyright)

2. **Contact page** — matching current layout:
   - Breadcrumb (Home > Contacts)
   - Google Map embed (40 Court Road, Malvern)
   - Contact details (address, email, phone)
   - Contact form (to be built — the current site links to an external booking tool)

3. **Blog listing page** (Sanity-powered)
   - Grid of blog post cards
   - Pagination
   - Category/tag filtering

4. **Blog post page** (Sanity-powered)
   - Rich text content from Sanity
   - Author info, publish date
   - Related posts

5. **Dynamic marketing/service pages** (Sanity-powered)
   - For future service pages (e.g., "Autism Assessments" landing page)
   - Flexible content blocks managed in Sanity

**Technical setup for Phase 1:**
- Initialize Next.js with App Router
- Configure Tailwind with custom theme (colors, fonts, spacing from design system above)
- Set up Sanity Studio (embedded or separate)
- Define Sanity schemas: `post`, `author`, `category`, `page` (flexible marketing pages)
- Contact form submitting to Supabase (or email via API route)
- Responsive design (mobile-first)
- SEO metadata, Open Graph tags
- Deploy to Vercel

**Content note:** Loraine will provide her own photos, bio text, and service descriptions. Use placeholder content during development but structure it so content is easy to swap in. Blog content will be managed entirely through Sanity.

---

### Phase 2: Client Management & Invoicing

**Goal:** Give Loraine a dashboard to manage her current counselling caseload, automate invoicing and payment reminders, and remove the manual burden of chasing payments.

**Key concept:** The system handles payment chasing so Loraine doesn't have to. She can tell clients "that's just the standard system" and stay emotionally detached from the financial side.

**Features:**

#### Client Records
- Client database in Supabase with fields: name, email, phone, preferred contact method (WhatsApp/SMS/email), session rate (default £100, supports custom rates like £50 discounted or £0 pro bono), status (active/paused/discharged), notes
- Each client has a session history log
- Pro bono clients are flagged so they skip the payment workflow but still have session records

#### Session Tracking
- Loraine marks each session: attended / did not attend / cancelled
- Session date, time, and duration recorded
- Simple calendar or list view of upcoming and past sessions

#### Invoicing
- After a session is marked as attended, the system generates an invoice at the client's rate
- Invoices sent via the client's preferred channel (WhatsApp/SMS/email)
- Invoice includes a Stripe payment link
- Invoice status tracking: sent / viewed / paid / overdue

#### Automated Payment Reminders
- If payment not received within X days (configurable, default 7 days), send a friendly reminder
- Second reminder after Y days (configurable, default 14 days) — slightly more direct but still warm
- Third reminder after Z days (configurable, default 21 days)
- Loraine can configure the delay intervals and message templates
- Reminders sent via the client's preferred channel
- Pro bono clients (£0 rate) are excluded from all payment reminders
- Loraine can manually mark a payment as received (for bank transfers, cash, etc.)
- Stripe webhook integration to auto-mark as paid when payment link is used

#### Communication Channels (Twilio)
- WhatsApp Business API as preferred channel
- SMS as fallback
- Email as additional option
- Per-client channel preference stored in their record

#### Dashboard
- Overview: upcoming sessions this week, outstanding invoices, recent payments
- Quick actions: mark session, send invoice, mark paid
- Simple, clean UI — Loraine is not technical, so this needs to be intuitive

---

### Phase 3: Booking & Pre-Screening for Autism Assessments

**Goal:** Allow potential clients to inquire about autism assessments, go through a pre-screening process, book an assessment, and pay online.

**Features:**

#### Inquiry Form
- Public-facing form on the "Autism Assessments" service page
- Collects: name, email, phone, brief description of why they're seeking an assessment
- Submits to Supabase, triggers notification to Loraine

#### Pre-Screening Questionnaire
- Automated reply to inquiry with a short screening questionnaire
- Purpose: determine if a full assessment is warranted
- Based on responses, the system (or Loraine) can:
  - Recommend proceeding to a full assessment
  - Suggest the assessment may not be needed (with a kind, supportive message)
  - Flag for Loraine's manual review

#### Booking Flow
- Available time slots (integrated with Loraine's schedule)
- Client selects a slot
- Stripe payment collected at booking
- Confirmation sent via preferred channel (WhatsApp/SMS/email)
- Automated reminders before the appointment (configurable timing)

#### Assessment Pricing
- Assessment fee (to be determined — likely different from counselling session rate)
- Possible package pricing (e.g., assessment + follow-up session)

---

### Phase 4: Online Assessment Tools & Scoring

**Goal:** Build an online questionnaire system for administering autism assessment instruments with automated scoring.

**Assessment instruments (to be confirmed by Loraine):**
- ADOS-2 (Autism Diagnostic Observation Schedule, 2nd Edition) — clinician-administered, observational
- DISCO (Diagnostic Interview for Social and Communication Disorders) — structured interview
- Possibly additional self-report tools (e.g., AQ-10, RAADS-R, CAT-Q) — client-completed

**Note:** ADOS-2 and DISCO are clinician-scored instruments. The online component may be:
- A clinician-facing scoring form Loraine fills in during/after sessions
- A client-facing self-report questionnaire (if using additional instruments like AQ-10)
- Or both

**Features:**

#### Questionnaire Engine
- Flexible question types: multiple choice (A/B/C/D), Likert scales, yes/no
- Support for different scoring methodologies per instrument:
  - Positive scoring (higher = more indicative)
  - Negative scoring (reverse-scored items)
  - Weighted scoring
  - Subscale scoring (different question groups scored separately)
- Questions, scoring rules, and instruments stored in the database (not hardcoded)
- New instruments can be added without code changes

#### Scoring Engine
- Automatic calculation of total scores and subscale scores
- Threshold/cutoff indicators (e.g., "above clinical threshold")
- Score interpretation text
- Results stored in the patient's record

#### Client Experience (for self-report tools)
- Clean, calm interface matching the site design
- Progress indicator
- Ability to save and resume
- Mobile-friendly
- Clear instructions

#### Clinician Experience (for ADOS-2, DISCO)
- Scoring form matching the instrument's structure
- Easy data entry during or after a session
- Automatic score calculation as items are entered

#### Data Security (HIPAA)
- All assessment data encrypted at rest (Supabase encryption)
- Row-level security — only Loraine can access patient data
- Audit logging on all data access
- Secure session management with timeouts
- No PHI in URLs or logs

---

### Phase 5: AI-Assisted Report Writing

**Goal:** Build a trainable AI system that helps Loraine write assessment reports, using the Anthropic Claude API.

**Concept:** Loraine provides example reports and adds rules over time to teach the system her clinical voice and reasoning patterns. The AI generates draft reports from assessment data, which she reviews, edits, and approves.

**Features:**

#### Report Template System
- Loraine defines the structure/sections of her reports
- Each section can have rules and examples
- The system learns from her corrections over time

#### Rule Builder
- Loraine can add rules like:
  - "If score on [subscale X] is above [threshold], include paragraph about [topic]"
  - "If answer to Q12 is C AND answer to Q15 is A, note [specific observation]"
  - "Always phrase [topic] in this way: [example phrasing]"
- Rules stored in the database
- Rules can be prioritized, enabled/disabled, and organized by report section

#### AI Report Generation
- Takes as input: assessment scores, subscale scores, individual answers, any session notes
- Applies Loraine's rules and examples
- Uses Claude API to generate a draft report in her clinical voice
- Output is a structured document she can review section by section

#### Review & Approval Workflow
- Loraine reviews the draft, makes edits
- Her edits can optionally be fed back as training examples
- Approved reports are stored and can be exported (PDF/DOCX)

#### Training Over Time
- Example reports stored as reference material
- Rules accumulate and refine the system's output
- Versioning so she can see how the system's output improves

---

### Phase 6: Zoom Recording Integration (OPTIONAL)

**Goal:** Deeply integrate Zoom sessions with the platform for recording, transcription, and AI analysis.

**Status:** This phase is optional and depends on whether Loraine decides she wants session recordings integrated into the platform. She may prefer to keep Zoom separate.

**If implemented:**
- Zoom HIPAA-compliant tier integration via Zoom API
- Session scheduling linked to booking system
- Automatic recording storage (encrypted, HIPAA-compliant)
- Transcription pipeline (Zoom's built-in or a third-party service)
- AI analysis of transcripts (Claude API) to extract key observations
- Findings linked to patient records
- Full BAA coverage with Zoom and any transcription service

**HIPAA considerations for this phase:**
- This is the heaviest compliance burden in the entire project
- Requires BAAs with: Zoom, transcription service, cloud storage provider
- Encrypted video storage with access controls
- Retention policies and secure deletion
- Full audit trail

---

## HIPAA Compliance Strategy

### Architecture-Level (Build from Day One)
- All data encrypted in transit (HTTPS everywhere) and at rest (Supabase encryption)
- Row-level security in Supabase — only authenticated practitioner can access patient data
- Role-based access control (currently single user, but built to scale)
- Audit logging middleware — log all data access and modifications
- Automatic session timeouts on the dashboard
- No PHI in URLs, logs, or error messages
- Secure API routes with authentication checks
- Environment variables for all secrets (never hardcoded)

### Administrative (Add Incrementally)
- BAA with Supabase (available on Pro plan)
- BAA with Stripe (available)
- BAA with Twilio (available on HIPAA-eligible plans)
- BAA with Anthropic (required for Phase 5 if passing any PHI to Claude API)
- BAA with Zoom (required only if Phase 6 is implemented)
- Data retention and deletion policies
- Incident response plan

### Phased Compliance
- **Phases 1-2:** Strong security architecture in place. Client data is contact info and payment records — sensitive but not clinical PHI. BAAs less critical but good to establish.
- **Phases 3-4:** Assessment data is clinical PHI. All BAAs must be in place. Full audit logging active.
- **Phase 5:** AI report generation — if any PHI is sent to Claude API, Anthropic BAA required. Consider anonymizing/de-identifying data before sending to the API where possible.
- **Phase 6:** Heaviest compliance burden. Full BAA chain required.

---

## Supabase Database Schema (High-Level)

This will evolve, but here's the starting structure for Phases 1-2:

### Tables

**clients**
- id (uuid, PK)
- created_at (timestamp)
- updated_at (timestamp)
- first_name (text)
- last_name (text)
- email (text)
- phone (text)
- preferred_contact_channel (enum: whatsapp, sms, email)
- session_rate (decimal, default 100.00)
- rate_type (enum: standard, discounted, pro_bono)
- status (enum: active, paused, discharged)
- notes (text, encrypted)

**sessions**
- id (uuid, PK)
- client_id (FK → clients)
- scheduled_date (timestamp)
- duration_minutes (integer, default 60)
- status (enum: scheduled, attended, no_show, cancelled)
- notes (text, encrypted)
- created_at (timestamp)

**invoices**
- id (uuid, PK)
- client_id (FK → clients)
- session_id (FK → sessions)
- amount (decimal)
- currency (text, default 'GBP')
- status (enum: draft, sent, viewed, paid, overdue, written_off)
- stripe_payment_link (text)
- stripe_payment_id (text, nullable)
- sent_at (timestamp, nullable)
- paid_at (timestamp, nullable)
- created_at (timestamp)

**payment_reminders**
- id (uuid, PK)
- invoice_id (FK → invoices)
- reminder_number (integer: 1, 2, 3)
- channel (enum: whatsapp, sms, email)
- sent_at (timestamp)
- message_template_id (FK → message_templates)

**message_templates**
- id (uuid, PK)
- type (enum: invoice, reminder_1, reminder_2, reminder_3, booking_confirmation, session_reminder)
- channel (enum: whatsapp, sms, email)
- subject (text, nullable — for email)
- body (text)
- is_active (boolean)
- created_at (timestamp)
- updated_at (timestamp)

**inquiries**
- id (uuid, PK)
- name (text)
- email (text)
- phone (text, nullable)
- message (text)
- source (enum: contact_form, assessment_inquiry)
- status (enum: new, responded, converted, closed)
- created_at (timestamp)

**audit_log**
- id (uuid, PK)
- user_id (uuid)
- action (text)
- table_name (text)
- record_id (uuid)
- details (jsonb)
- ip_address (text)
- created_at (timestamp)

### Row-Level Security
- All clinical tables restricted to authenticated practitioner only
- `audit_log` is append-only (no updates or deletes)
- Public access only to `inquiries` table (insert only, for contact form)

---

## Project Structure (Suggested)

```
grow-change-strive-thrive/
├── CLAUDE.md                          # Claude Code persistent context
├── docs/
│   ├── PROJECT_PLAN.md                # This document (living master plan)
│   ├── PHASE_1_SPEC.md                # Detailed Phase 1 specification (generated as needed)
│   ├── PHASE_2_SPEC.md                # Detailed Phase 2 specification
│   └── DESIGN_SYSTEM.md               # Expanded design tokens and component patterns
├── public/
│   ├── images/                        # Static images (logo, placeholder images)
│   └── fonts/                         # Custom fonts if needed
├── src/
│   ├── app/                           # Next.js App Router pages
│   │   ├── (public)/                  # Public-facing routes (grouped)
│   │   │   ├── page.tsx               # Home page
│   │   │   ├── contact/
│   │   │   ├── blog/
│   │   │   └── [slug]/               # Dynamic Sanity marketing pages
│   │   ├── (dashboard)/               # Practitioner dashboard (protected)
│   │   │   ├── dashboard/
│   │   │   ├── clients/
│   │   │   ├── sessions/
│   │   │   ├── invoices/
│   │   │   └── settings/
│   │   ├── api/                       # API routes
│   │   │   ├── webhooks/
│   │   │   │   ├── stripe/
│   │   │   │   └── twilio/
│   │   │   ├── invoices/
│   │   │   ├── reminders/
│   │   │   └── contact/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                        # Shared UI primitives
│   │   ├── public/                    # Public site components (hero, nav, footer, etc.)
│   │   └── dashboard/                 # Dashboard components
│   ├── lib/
│   │   ├── supabase/                  # Supabase client, types, queries
│   │   ├── stripe/                    # Stripe utilities
│   │   ├── twilio/                    # Twilio/WhatsApp utilities
│   │   ├── sanity/                    # Sanity client, queries
│   │   └── utils/                     # Shared utilities
│   ├── sanity/
│   │   ├── schemas/                   # Sanity content schemas
│   │   └── sanity.config.ts
│   └── styles/
│       └── globals.css                # Tailwind base + custom styles
├── supabase/
│   └── migrations/                    # Database migrations
├── tailwind.config.ts
├── next.config.ts
├── package.json
└── .env.local                         # Environment variables (never committed)
```

---

## Environment Variables Needed

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
SUPABASE_SERVICE_ROLE_KEY=

# Sanity
NEXT_PUBLIC_SANITY_PROJECT_ID=
NEXT_PUBLIC_SANITY_DATASET=
SANITY_API_TOKEN=

# Stripe
STRIPE_SECRET_KEY=
STRIPE_WEBHOOK_SECRET=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Twilio
TWILIO_ACCOUNT_SID=
TWILIO_AUTH_TOKEN=
TWILIO_WHATSAPP_NUMBER=
TWILIO_SMS_NUMBER=

# Anthropic (Phase 5)
ANTHROPIC_API_KEY=

# Zoom (Phase 6, optional)
ZOOM_API_KEY=
ZOOM_API_SECRET=

# General
NEXT_PUBLIC_SITE_URL=
```

---

## Key Decisions Made

| Decision | Choice | Rationale |
|----------|--------|-----------|
| Video sessions | Zoom HIPAA tier (external) | Reduces build complexity, proven HIPAA compliance |
| AI provider | Anthropic Claude API | Consistent with developer's other projects |
| CMS | Sanity | Headless CMS, great Next.js integration, Loraine can manage content |
| Payment reminders | WhatsApp (preferred) > SMS (fallback) > Email | Client preference per record |
| Pricing model | Per-session, variable rate per client | £100 standard, £50 discounted, £0 pro bono |
| Session duration | 50-60 min talking + 10 min admin | Matches current practice |
| HIPAA approach | Security architecture from day one, BAAs incrementally | Pragmatic — full compliance by Phase 4 |
| Zoom recordings | Optional (Phase 6) | May not be needed; assess after Phase 5 |
| Assessment tools | ADOS-2 and DISCO (to be confirmed) | Loraine to confirm exact instruments and any self-report tools |

## Open Questions (To Confirm with Loraine)

- [ ] Exact assessment instruments used (ADOS-2 and DISCO confirmed as likely — any others?)
- [ ] Are there self-report questionnaires clients complete on their own (e.g., AQ-10, RAADS-R)?
- [ ] Assessment pricing (per assessment? package deal?)
- [ ] Preferred reminder intervals (currently set to 7/14/21 days — adjust?)
- [ ] Preferred reminder message tone (friendly templates to be drafted)
- [ ] Does she want email notifications for new inquiries, or just dashboard alerts?
- [ ] Logo files — does she have high-res versions of the butterfly logo?
- [ ] Photos — does she have professional photos for the new site, or reuse current ones?
- [ ] Any specific blog categories or topics she wants to launch with?
- [ ] Does she need multi-user access (e.g., a receptionist or assistant) or is it just her?
