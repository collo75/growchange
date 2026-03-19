# GrowChangeStriveThrive — Project Memory

## Tech Stack
- **Framework:** Next.js 16 (App Router) with TypeScript
- **Styling:** Tailwind CSS v4 (CSS-based config in globals.css via `@theme` — NO tailwind.config.ts)
- **CMS:** Sanity (embedded studio at /studio)
- **Database:** Supabase (PostgreSQL + RLS)
- **Email:** Resend
- **Deployment:** Vercel

## Key Architectural Decisions
- Tailwind v4: all theme config is in `src/app/globals.css` via `@theme` block
- Route groups: `(public)` for public pages, `(dashboard)` for Phase 2 admin
- Sanity Studio embedded at `/studio` via `src/app/studio/[[...tool]]/page.tsx`
- Contact form: POST to `/api/contact` → Supabase insert + Resend email
- Images in `public/images/` (copied from `old_site_images/`)

## Current Phase
**Phase 1: Website & Public Presence** — in progress

## Environment Variables Needed
See `.env.example` for all required variables:
- NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY
- NEXT_PUBLIC_SANITY_PROJECT_ID, NEXT_PUBLIC_SANITY_DATASET, SANITY_API_TOKEN
- RESEND_API_KEY
- NEXT_PUBLIC_SITE_URL

## Brand Colors (CSS custom properties in globals.css)
- --color-teal: #5BBEC9 (primary)
- --color-teal-dark: #4A9BA5
- --color-teal-light: #E8F7F9
- --color-brand-accent: #F5F5F5
- --color-brand-footer: #FAFAFA
- --color-text-primary: #333333
- --color-text-body: #666666

## File Structure
- Sanity schemas: `src/sanity/schemas/`
- Sanity client & queries: `src/lib/sanity/`
- Layout components: `src/components/layout/`
- Home sections: `src/components/home/`
- Contact form: `src/components/contact/ContactForm.tsx`
- PageBuilder: `src/components/page-builder/PageBuilder.tsx`
- API routes: `src/app/api/`
- DB migrations: `supabase/migrations/`

## Reference
See `docs/PROJECT_PLAN.md` for the full brief.
