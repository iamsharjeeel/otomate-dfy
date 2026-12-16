# Handover — otomate DFY landing

## What changed (editorial redesign + real quote API)

- Replaced AI-template look with a restrained editorial layout: Newsreader + Source Sans 3, ink/paper/forest accent, left-aligned sections, thin rules, service table, numbered lists
- Hero workflow diagram SVG (trigger → SMS → wait → tag); lower page keeps ticket → QA report snippet
- Hero no longer repeats the header otomate wordmark; agency note sits under CTAs
- Rewrote copy in plain, specific shop language
- Quote form posts to `/api/quote` → Resend email to `NOTIFY_EMAIL`; honeypot + validation; visible fallback contact `ctrldone2019@gmail.com`
- `vercel.json` rewrite excludes `/api/*`

## Why

Live page read as a generic AI landing; mailto form needed a real submission path on Vercel.

## Files touched

- `src/App.tsx`, `src/index.css`, `src/config.ts`, `index.html`
- `src/components/QuoteForm.tsx`, `src/components/TicketSnippet.tsx`
- `api/quote.ts`, `vercel.json`, `.env.example`
- Removed `src/components/HeroVisual.tsx`
- `README.md`, `HANDOVER.md`, `CHANGELOG.md`

## Pending / needs input

- Optional: custom `public/og.png`
- Confirm custom domain if not staying on `otomate-dfy.vercel.app`
