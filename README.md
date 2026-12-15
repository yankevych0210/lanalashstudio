# Lana Studio

Marketing website for **Lana Studio** — lash extensions, lash and brow lamination, brows and sugaring in Walnut Creek and San Francisco, CA.

**Live:** https://lanalashstudio.com

## Overview

A static site with no build step and no dependencies: plain HTML pages, one shared stylesheet (`styles.css`) and one shared script (`site.js`). Photos live in `images/`, videos in `videos/`.

**Pages:** the home page (`index.html`) plus service pages for search: `/lash-extensions-walnut-creek`, `/lash-lift-walnut-creek`, `/brow-lamination-walnut-creek`, `/sugaring-waxing-walnut-creek` and `/lash-extensions-san-francisco`.

**Sections:** hero, about, services, recent work (filterable gallery with lightbox), before/after slider, prices (per studio and category), reviews, booking, FAQ.

**Booking** goes through Square Appointments (one booking page per studio). Visitors can also send a pre-filled request by SMS or WhatsApp; the message is built from the options they pick on the page.

## Project structure

```
.
├── index.html            # home page: all services, prices, reviews, booking
├── lash-extensions-walnut-creek.html   # service page: lash extensions + fills
├── lash-lift-walnut-creek.html         # service page: lash lift + tint
├── brow-lamination-walnut-creek.html   # service page: brow lamination, shape, tint
├── sugaring-waxing-walnut-creek.html   # service page: sugaring and waxing
├── lash-extensions-san-francisco.html  # San Francisco: lashes, fills, sugaring, SF prices
├── styles.css            # styles shared by all pages
├── site.js               # menu, booking popup, gallery, slider, price tabs, booking message
├── 404.html              # "page not found" page (served by Vercel automatically)
├── images/
│   ├── og-cover.jpg      # social sharing preview (1200×630)
│   └── photo-XX.jpg      # logo, portrait, gallery and before/after photos, video posters
├── videos/
│   └── sugaring-NN.mp4   # sugaring page: 02 is the hero video (desktop only), 01 and 03 the clips
├── favicon.ico           # browser tab icon (legacy browsers)
├── favicon-32.png        # browser tab icon
├── apple-touch-icon.png  # iOS home-screen icon
├── icon-192.png          # Android / web app icon
├── icon-512.png          # web app icon, logo in structured data
├── site.webmanifest      # web app manifest (name, colors, icons)
├── robots.txt
├── sitemap.xml
├── vercel.json           # clean URLs, security headers, image caching
└── docs/
    ├── CONTENT.md        # how to update prices, hours, photos and links
    └── HISTORY.md        # who requests changes, outside services, change log
```

## Running locally

Any static file server works. From the project root:

```bash
python3 -m http.server 8000
# or
npx serve .
```

Then open http://localhost:8000.

Pages use root-relative paths (`/styles.css`, `/site.js`), so open them through a server, not directly from disk. Locally the service pages open with `.html` (`/lash-lift-walnut-creek.html`); on Vercel without it.

## Deployment

The site is hosted on [Vercel](https://vercel.com) and deploys automatically:

- A push to `main` publishes to production.
- A push to any other branch, or a pull request, gets its own preview URL.

Vercel project settings: **Framework preset** Other, **Root directory** `./`, no build command, no output directory, no environment variables.

The domain `lanalashstudio.com` (and `www`) is attached under **Settings → Domains** in the Vercel project.

## Updating content

Prices, working hours, contacts, booking links, photos and reviews are all edited directly in `index.html`. See **[docs/CONTENT.md](docs/CONTENT.md)** for where each piece lives and what else needs updating alongside it, and **[docs/HISTORY.md](docs/HISTORY.md)** for past changes and the outside services (Square, Google Business Profile) that may need the same update.

After a content change, check it at both phone width and desktop width before pushing to `main`.

## SEO

- `<title>`, meta description, canonical URL and Open Graph / Twitter tags in `<head>`
- `BeautySalon` structured data (JSON-LD) with both locations, phone and opening hours
- `sitemap.xml` and `robots.txt`

Structured data can be checked with Google's [Rich Results Test](https://search.google.com/test/rich-results).

Keyword choices are based on Google Search Console data (December 2026):

- People search for **service + "Walnut Creek"** ("lash lift walnut creek") and **"near me"** ("lash fill near me"). The title, meta description and the first line of the `<h1>` (`class="h1-kicker"`) name the main services and Walnut Creek.
- Americans call a refill a **"fill"**. The site says "Fills (refills)" / "Lash fill" wherever refills are named.
- Keep the title, meta description, `og:`/`twitter:` descriptions and the JSON-LD `description` in sync when changing them.

## Browser support

Current versions of Safari (iOS and macOS), Chrome, Edge and Firefox. The layout is mobile-first and respects `prefers-reduced-motion`.

## License

Copyright © 2026 Lana Studio. All rights reserved. The code, photos and branding are not licensed for reuse — see [LICENSE](LICENSE).
