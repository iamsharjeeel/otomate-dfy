# otomate DFY landing

Marketing landing page for otomate’s Done-For-You (DFY) white-label HighLevel implementation services.

## Stack

- Vite 8 + React 19 + TypeScript
- Tailwind CSS 4 (`@tailwindcss/vite`)
- Static SPA output (`dist/`)

## Local development

```bash
npm install
npm run dev
```

```bash
npm run build
npm run preview
```

## Vercel settings

| Setting | Value |
| --- | --- |
| Framework preset | Vite |
| Build command | `npm run build` |
| Output directory | `dist` |
| Install command | `npm install` |
| Node.js | 20.x (or current LTS) |

Root directory: repository root (no monorepo subfolder).

## Contact / quote form

- Visible contact email: `ctrldone2019@gmail.com` (`CONTACT_EMAIL` in `src/config.ts`)
- Form posts to `/api/quote` (Vercel Node function), which emails `NOTIFY_EMAIL` via Resend
- Required Vercel env (Production + Preview): `RESEND_API_KEY`, `NOTIFY_EMAIL`, `FROM_EMAIL` (see `.env.example`)

## Brand notes

- Brand: otomate (a CtrlDone product / sub-brand)
- Logo: `public/otomate-logo.png` (exact header asset from https://otomate.biz)
- Accent: `#2BD9B8` (otomate.biz `--color-lv2mt3oc` / CTA fill); ink `#1A2129` (otomate.biz `--color-lv2mtccz`)
- Header lockup: logo + subtle “by CtrlDone”
- Footer: logo + “A CtrlDone product” + “otomate, a CtrlDone company”
- Sign-off: “The otomate team”
- Link back to https://otomate.biz in the footer
- Design: editorial (Newsreader + Source Sans 3), ink/paper/teal accent, table + ticket snippet — not card-grid marketing template
