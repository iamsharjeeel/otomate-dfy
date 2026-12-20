# Handover — otomate DFY landing

## What changed (brand match to otomate.biz)

- Replaced text wordmark in header/footer with the exact otomate.biz header logo PNG
- Matched accent to otomate.biz `#2BD9B8` and ink to `#1A2129`; CTAs use teal + dark text like otomate.biz
- Updated favicon colors / crop to brand teal; kept CtrlDone product notes and quote form

## Why

Sharjeel asked for the DFY page logo and color to match https://otomate.biz exactly (not an approximation).

## Brand sources

- Logo URL: `https://storage.googleapis.com/msgsndr/ctTIQFLFIuaDadlsV39H/media/1afba837-0398-4afa-be56-bbb39a2135ba.png` (header `#image-lRvaHTjeq1`)
- Accent `#2BD9B8`: otomate.biz CSS `--color-lv2mt3oc` (CTA `background-color`, computed `rgb(43, 217, 184)`)
- Ink `#1A2129`: otomate.biz CSS `--color-lv2mtccz` (CTA text color)
- Secondary/link blue on otomate.biz (not used as DFY accent): `#188bf6` (`--secondary` / `--link-color`)

## Files touched

- `public/otomate-logo.png`, `public/favicon.png`, `public/favicon.svg`
- `src/App.tsx`, `src/index.css`, `src/components/QuoteForm.tsx`, `src/components/WorkflowDiagram.tsx`
- `index.html`, `README.md`, `HANDOVER.md`, `CHANGELOG.md`

## Pending / needs input

- Optional: custom `public/og.png` using new logo
- Confirm custom domain if not staying on `otomate-dfy.vercel.app`
