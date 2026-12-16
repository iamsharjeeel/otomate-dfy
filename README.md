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

## Contact email

`CONTACT_EMAIL` in `src/config.ts` is `ctrldone2019@gmail.com`. The quote form opens a prefilled `mailto:` to that address; the same address is shown as a plain link.

## Brand notes

- Brand: otomate (a CtrlDone product / sub-brand)
- Header lockup: “otomate” + subtle “by CtrlDone”
- Footer: “A CtrlDone product” + “otomate, a CtrlDone company”
- Sign-off: “The otomate team”
- Link back to https://otomate.biz in the footer
