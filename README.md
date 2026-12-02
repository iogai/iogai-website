# IOGAI — iogai.com

Marketing site for IOGAI - Appliance & Refrigeration Repair Service (Iogai Refrigeration Inc),
Huntington Beach, CA. Appliance and refrigeration repair for homes and businesses across
Orange County & Long Beach.

Built with Next.js (App Router), TypeScript, Tailwind CSS and Framer Motion. Deployed on Vercel.

## Getting started

```bash
npm install
npm run dev        # http://localhost:3000
```

```bash
npm run build && npm start   # production
```

## Environment

Set these in Vercel (or `.env.local` for local runs). Secrets are never committed.

| Variable | Purpose |
|---|---|
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Send booking leads by email (Gmail App Password). |
| `TEAM_LEAD_EMAIL`, `LEAD_EMAIL` | Where booking leads are delivered. |
| `NEXT_PUBLIC_FB_PIXEL_ID` | Meta Pixel. Dormant until set. |
| `NEXT_PUBLIC_GA_ID` | GA4 / Google Ads. Dormant until set. |

## Structure

- `app/` — routes: home, `/repair`, `/care`, `/maintenance-contracts`, `/service-areas`, `/brands`, `/careers`, `/privacy`, `/terms`, `api/lead`, `robots.ts`, `sitemap.ts`.
- `components/` — page sections and UI pieces.
- `lib/copy.ts` — all site copy (business name, phone, BHGS registration, prices, FAQ).
- `public/` — images and media.

## Business facts the copy must keep

- BHGS Major Appliance Repair Reg. A50829. No CSLB license, so never "Licensed".
- No HVAC and no appliance installation.
- Service area wording: "Orange County & Long Beach".
