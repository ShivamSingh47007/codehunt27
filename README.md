# CodeHunt 2027 - F1 Competition Portal

The official web app for **CodeHunt 2027**, a Formula 1 themed coding competition. A motorsport broadcast HUD
(telemetry ticker, RPM tachometer, scroll-linked circuit bar, Lights Out launch transition) wrapped around a
human-centred paddock showcase, built to be fast on phones and laptops.

* **No accounts, no login, no signup.** Every "REGISTER ON UNSTOP" button plays a short Lights Out launch
  transition and redirects to the official Unstop page (`NEXT_PUBLIC_UNSTOP_URL`).
* **Pure JavaScript** (`.js` / `.jsx`) on Next.js 15 (App Router) + React 19, Tailwind CSS 3.4, framer-motion, GSAP.
* **Works with or without MongoDB.** With `MONGODB_URI` unset (or unreachable) every page and API route serves
  `src/data/fallbackData.js` and answers with HTTP 200 plus the header `X-Data-Source: fallback`.

## Requirements

* Node.js **20.12 or newer** (22 recommended)
* npm 10+
* *Optional:* MongoDB (local or Atlas) for persisted tracks/schedule/click counter/contact inquiries
* *Optional but recommended:* [ffmpeg](https://ffmpeg.org/download.html) on your `PATH` (or `FFMPEG_PATH`) so the
  asset script can build the hero video, poster and two GIFs

## Setup

```bash
cd codehunt-2027

# 1. Install dependencies
npm install

# 2. Environment
cp .env.example .env.local        # Windows PowerShell: Copy-Item .env.example .env.local
#    then edit .env.local:
#      NEXT_PUBLIC_UNSTOP_URL   -> the official Unstop competition page
#      NEXT_PUBLIC_RACE_DATE    -> ISO date with offset, e.g. 2027-03-20T09:00:00+05:30
#      MONGODB_URI              -> optional

# 3. Download videos, GIFs and photos into public/assets/
npm run download-assets

# 4. (Optional) seed MongoDB with tracks, schedule and the click counter
npm run seed

# 5. Run
npm run dev          # http://localhost:3000
# or a production build:
npm run build && npm start
```

`.env.local` is created for you with the default Unstop URL (`https://unstop.com`) and race date, so
`npm run dev` works immediately. Replace the URL with the real event slug before launch.

### Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_UNSTOP_URL` | Yes (defaults to `https://unstop.com`) | Destination of every registration CTA |
| `NEXT_PUBLIC_RACE_DATE` | Yes (defaults to `2027-03-20T09:00:00+05:30`) | Drives the hero countdown and registration status |
| `MONGODB_URI` | No | Enables persistence; fallback data is used when empty or unreachable |
| `NEXT_PUBLIC_SITE_URL` | No | Absolute URL for social metadata (defaults to `http://localhost:3000`) |

Note: `NEXT_PUBLIC_*` values are inlined at **build time** - rebuild after changing them.

## Deploy on Vercel

The repo root is the Next.js project, so Vercel detects it automatically (no build settings to change).

1. Push this repo to GitHub, then in Vercel choose **Add New > Project** and import it.
2. Add **Environment Variables** (Project Settings > Environment Variables):
   * `NEXT_PUBLIC_UNSTOP_URL` - the official Unstop competition page
   * `NEXT_PUBLIC_RACE_DATE` - e.g. `2027-03-20T09:00:00+05:30`
   * `NEXT_PUBLIC_SITE_URL` - your final site URL (used for social metadata)
   * `NEXT_PUBLIC_CONTACT_EMAIL` - optional, the club inbox shown on the site
   * `MONGODB_URI` - optional (see MongoDB below). Without it the site runs on fallback data.
3. Deploy. Media is already committed under `public/assets/`, so `download-assets` is not needed on Vercel.

`NEXT_PUBLIC_*` values are baked in at build time, so redeploy after changing them. On Vercel (serverless) the
fallback click counter and contact receipts are not persisted between invocations; set `MONGODB_URI` if you want
real counts and stored inquiries (MongoDB Atlas network access must allow Vercel, e.g. `0.0.0.0/0`).

### Optional: static export (any static host)

`npm run build:static` (with `BASE_PATH=/repo-name` for a sub-path host such as GitHub Pages) writes a plain
HTML/CSS/JS site to `./out`. There are no API routes in that mode: the click counter is hidden and the contact
form opens the visitor's email app. Use the normal Vercel/Node deployment for the full experience.

## Asset pipeline (`npm run download-assets`)

Downloads openly licensed motorsport media from Wikimedia Commons into the exact filenames the UI expects:

| File | Notes |
| --- | --- |
| `public/assets/video/hero-race.mp4` | Looping hero background, transcoded to under 5 MB, muted (needs ffmpeg) |
| `public/assets/images/hero-poster.webp` | Video poster and low-data / reduced-motion fallback (needs ffmpeg) |
| `public/assets/gifs/pit-stop.gif`, `speed-blur.gif` | Lightweight loops for the overview cards (needs ffmpeg) |
| `public/assets/gifs/checkered-flag.gif` | Used in the Unstop launch overlay and finish banner |
| `public/assets/images/driver-*.jpg`, `circuit-night.jpg`, `pit-wall.jpg` | Photography with dark overlays |
| `public/assets/CREDITS.md` | Auto-generated attribution (author + licence) for every source |

Choices avoid identifiable drivers and team branding where possible. The script retries on rate limits, tries
fallback sources, prints a verification table, and never leaves a broken UI: every `<img>`/`<video>` has an
`onError` fallback to a carbon / speed-line backdrop. To use your own media, drop files with the same names into
`public/assets/` (and keep `CREDITS.md` accurate for anything you add).

## MongoDB

```bash
# .env.local
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/codehunt2027
npm run seed
```

`npm run seed` upserts the 4 tracks, 4 race-weekend sessions and the `unstop_clicks` counter. It is safe to
re-run and never resets a live click count. Collections: `tracks`, `scheduleitems`, `telemetrystats`, `inquiries`.

### API routes

| Route | Description |
| --- | --- |
| `GET /api/event` | Event name, race date, venue, Unstop URL, registration status, total Unstop redirects, announcements |
| `GET /api/tracks` | Coding tracks (difficulty, team size, prize pool) |
| `GET /api/schedule` | Race-weekend timetable |
| `GET /api/telemetry/click` | Current anonymous Unstop redirect count |
| `POST /api/telemetry/click` | Atomically `$inc`s the counter (called via `sendBeacon`; no identifiers stored) |
| `POST /api/contact` | Validates and stores a pit-wall inquiry; returns a receipt such as `PIT-2027-4821` |

Every route returns `200` with `X-Data-Source: database | fallback`.

## Project structure

```
codehunt-2027/
  scripts/        download-assets.mjs, seed-db.mjs
  public/assets/  video/, gifs/, images/
  src/app/        layout, template (route transitions), pages, api routes
  src/components/ layout/, animations/, ui/, sections/
  src/hooks/      useCountdown, useScrollTelemetry, useReducedMotion
  src/lib/        mongodb.js, dataSource.js (server), unstop.js (client), gsapClient.js
  src/models/     Track, ScheduleItem, TelemetryStat, Inquiry
  src/data/       fallbackData.js, navLinks.js
```

## Customising content

* **Copy, tracks, schedule, prizes, FAQs, organisers:** edit `src/data/fallbackData.js` (or re-seed MongoDB).
  Prize amounts, the venue, the sponsor list and the contact email are **placeholders** - replace them with the
  real event details before launch.
* **Design tokens** (colours, fonts, keyframes): `tailwind.config.js` and `src/app/globals.css`.
* **Lights Out timing:** `src/components/animations/LightsOutTransition.jsx` (`TIMING`).

## Accessibility and performance

* Respects `prefers-reduced-motion` (no route gantry, no car wipe, no ticker/parallax, static counters).
* Skip link, semantic landmarks, labelled form controls, keyboard-operable accordion and drawer.
* 44 x 44 px minimum tap targets; no horizontal overflow at 375 px or 1440 px.
* Decorative motion animates `transform` / `opacity` only.

## Scripts

| Script | Action |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint (`next/core-web-vitals`) |
| `npm run download-assets` | Fetch media into `public/assets/` |
| `npm run seed` | Seed MongoDB (needs `MONGODB_URI`) |

## Legal

CodeHunt 2027 is an independent student competition. All branding is original; it uses no Formula 1, FIA or
team marks and no real driver likenesses. Photography credits live in `public/assets/CREDITS.md`.
