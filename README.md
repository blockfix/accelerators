# accelerators.club — AC Capsule
Production-ready **Next.js 14 + TypeScript + Tailwind** site. Glass UI, infographics, pricing, contact API.

## Quick Deploy (Vercel)
1. Create a new GitHub repo and paste these files.
2. Go to **Vercel → Import Project** → select the repo → **Deploy**.
3. (Optional) Add env vars:
   - `PLAUSIBLE_DOMAIN` for analytics
   - `RESEND_API_KEY`, `RESEND_FROM`, `RESEND_TO` for contact emails
4. Point your domain **accelerators.club** to Vercel (Apex/WWW per Vercel guide).

## Local Dev
```bash
npm i
npm run dev
```

## Customize
- Content: `app/page.tsx`
- Colors: `tailwind.config.ts` (`brand.blue`, `brand.slate`)
- Header wordmark: `components/Brand.tsx` (shows **"acclerators.club"** as text)
- Legal: `app/(legal)/*`
- Contact API: `app/api/contact/route.ts` (uses Resend if keys provided; else writes to `/tmp`)

## Notes
- No paid fonts, no heavy UI kits. Lighthouse-friendly.
- Glass effect via `.glass` utility in `app/globals.css`.
