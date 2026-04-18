# Stillpoint

A quiet, purple-and-cream landing page for a forthcoming meditation app.

## What's built

- **Hero** with animated pulse badge + inline email capture
- **Features** section (guided sessions, sleep stories, quiet progress)
- **Principles** section with gradient purple card
- **Waitlist** form (bottom) that:
  - POSTs to `/api/waitlist`
  - Stores email in Supabase `stillpoint_waitlist`
  - Fires a Resend confirmation email (HTML templated)
- SEO: `sitemap.xml`, `robots.txt`, schema.org JSON-LD (WebSite + Organization)
- Harbor hook: `stillpoint_content` table for future blog/article writes

## Stack

- [Astro 6](https://astro.build) with `@astrojs/vercel` adapter (server output)
- [Tailwind CSS v4](https://tailwindcss.com) via `@tailwindcss/vite`
- [Supabase](https://supabase.com) for waitlist + content
- [Resend](https://resend.com) for confirmation emails

## Environment

Copy `.env.example` to `.env` and fill:

| var | purpose |
| --- | --- |
| `PUBLIC_SUPABASE_URL` | Supabase project URL |
| `PUBLIC_SUPABASE_ANON_KEY` | Anon/publishable key |
| `RESEND_API_KEY` | Resend API key |
| `PUBLIC_SITE_URL` | Canonical origin, e.g. `https://stillpoint.vercel.app` |

## Run locally

```bash
npm install
npm run dev
```

## Next steps (manual TODOs)

- Verify a sending domain in [Resend](https://resend.com/domains) so emails come from `hello@yourdomain` instead of `onboarding@resend.dev`.
- Hook up a custom domain in Vercel → Project → Domains.
- Edit `src/pages/index.astro` to swap copy or add screenshots.
- (Future) Surface `stillpoint_content` rows as a blog at `/blog/[slug]`.
