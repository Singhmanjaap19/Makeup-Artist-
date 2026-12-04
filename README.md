# Atelier Vance — Luxury Makeup Artist Website (Next.js)

A luxury editorial Next.js website designed for bridal, red carpet, and editorial makeup artists, featuring Framer Motion animations, a filterable lookbook lightbox, an interactive before/after look comparison slider, tabbed service packages, and a full-stack reservation system.

## Quick Start

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Making Reservations Email the Makeup Artist Automatically

1. Copy `.env.example` to `.env.local`.
2. Set `ARTIST_EMAIL` and `ARTIST_WHATSAPP` (digits only with country code).
3. Choose **one** email provider:
   - **Resend (Recommended)**: Set `RESEND_API_KEY` (and `RESEND_FROM_EMAIL`).
   - **SMTP (Gmail / Outlook / cPanel)**: Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASS`.
4. Restart the Next.js server (`npm run dev` or `npm run build && npm run start`).

When a client clicks **Send Request to Makeup Artist**, `POST /api/book`:
- Emails an HTML reservation card directly to `ARTIST_EMAIL` (with `Reply-To` set to the client's email) and sends an auto-confirmation to the client.
- Logs the inquiry to `data/bookings.json`.
- Provides one-click **Send via WhatsApp** and **Open Email App** actions on the confirmation screen.

## Customizing for Your Client

- **Branding, Packages, Portfolio & Testimonials**: Edit `src/data/studio.ts`.
- **Colors & Typography**: Edit `@theme` variables in `src/app/globals.css` and fonts in `src/app/layout.tsx`.
- **Portfolio Photos**: Replace the demo images inside `public/images/`.
