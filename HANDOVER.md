# Handover — otomate DFY landing

## What changed

- Scaffolded Vite + React + TypeScript + Tailwind CSS 4 static landing page
- Single-page DFY marketing site: hero, audience, services, how it works, engagement models, security, FAQ, quote form, footer
- Quote form opens prefilled `mailto:` to `CONTACT_EMAIL` (`ctrldone2019@gmail.com`)
- Subtle CtrlDone lockups in header (“by CtrlDone”) and footer (“A CtrlDone product”)
- SEO meta + Open Graph tags; `public/og.png`, favicon
- `vercel.json` SPA rewrite; README with Vercel build settings

## Why

Empty repo needed a deployable marketing page for otomate DFY white-label implementation services, targeting agencies, without fake social proof or unsupported compliance claims.

## Files touched

- `package.json`, `vite.config.ts`, `index.html`, `vercel.json`
- `src/App.tsx`, `src/main.tsx`, `src/index.css`, `src/config.ts`
- `src/components/HeroVisual.tsx`, `src/components/QuoteForm.tsx`
- `public/favicon.svg`, `public/og.png`
- `README.md`, `HANDOVER.md`, `CHANGELOG.md`

## Pending / needs input

- Confirm production URL for canonical/OG tags (currently `https://dfy.otomate.biz/`)
- Optional: replace `public/og.png` with a designed brand OG asset
- Connect GitHub repo to Vercel and deploy from the PR branch or main after merge
