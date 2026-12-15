# Updating content

The site has six pages, each a plain HTML file. Styles are shared in `styles.css` and behaviour in `site.js`.

| Page | File | What it covers |
|---|---|---|
| Home | `index.html` | Everything: all services, both studios, all prices, booking |
| Lash extensions | `lash-extensions-walnut-creek.html` | Full sets and fills in Walnut Creek |
| Lash lift | `lash-lift-walnut-creek.html` | Lash lift, tint and brow add-ons in Walnut Creek |
| Brow lamination | `brow-lamination-walnut-creek.html` | Brow lamination, shape and tint (plus lash lift add-on) in Walnut Creek |
| Sugaring & waxing | `sugaring-waxing-walnut-creek.html` | All hair removal prices in Walnut Creek |
| San Francisco | `lash-extensions-san-francisco.html` | Everything done in San Francisco: lash extensions, fills, sugaring and waxing, SF prices, hours and address |

The easiest way to find each piece is to search the files for the marker listed below (Cmd+F / Ctrl+F; in VS Code, Cmd+Shift+F searches all files at once).

Several facts, such as prices, the phone number and hours, appear in more than one place and on more than one page. Each section below lists every place that has to change together. **When in doubt, search the whole project for the old value** (for example `$140` or `6289460049`) and change every hit.

---

## Prices

Search for `id="prices"`.

Prices are split into four tabs (`id="p1"` to `id="p4"`), and each tab has one block per studio:

| Tab | Panel id |
|---|---|
| Lash extensions | `p1` |
| Refills | `p2` |
| Lamination & brows | `p3` |
| Sugaring & waxing | `p4` |

Inside each panel:

- `data-studio="wc"` holds Walnut Creek prices
- `data-studio="sf"` holds San Francisco prices

Each price is one row:

```html
<div class="prow"><span class="n">Classic</span><span class="d"></span><span class="p">$140</span></div>
```

To add a short description under the name, put it in `<small>` inside the name:

```html
<span class="n">Express extension<small>About 60% of lashes, a quick natural look</small></span>
```

**Also update:**

- the "from $…" starting prices in the **Services** section (search `class="from"`). They should match the cheapest option at either studio.
- the **service pages**:

| Price | Also on | Where on that page |
|---|---|---|
| Full sets, bottom lashes, removal | `lash-extensions-walnut-creek.html` | `class="style-card"` blocks and the rows under them; hero chips ("Full sets from $110") |
| Fills (both windows) | `lash-extensions-walnut-creek.html` | `id="fills"` section; hero chip "Fills from $60" |
| Lash lift, tint, lift + tint, brow lamination, brow shape + tint | `lash-lift-walnut-creek.html` | `id="prices"` section, hero chips, the "Lash lift or extensions?" cards and the tint FAQ answer |
| All brow prices, lash lift, lift + tint | `brow-lamination-walnut-creek.html` | `id="prices"` section; hero chips ("Lamination $100", "Shape from $40") |
| Sugaring & waxing (Walnut Creek) | `sugaring-waxing-walnut-creek.html` | `id="prices"` section; hero chips; the Brazilian FAQ answer |
| **All San Francisco prices** (full sets, fills, sugaring) | `lash-extensions-san-francisco.html` | the three price sections; hero chips ("Full sets from $130", "Fills from $60") |
| Any of the above | every service page | `"offers"` in the JSON-LD `<script>` in `<head>`; the meta, Open Graph and Twitter descriptions on the lash lift, brow and sugaring pages mention prices |

### Refills (Walnut Creek)

Walnut Creek refills have two time windows, each in its own block: `class="refill" data-d="7"` and `data-d="14"`. The buttons above them (`id="refillTabs"`) switch between the blocks; each button's `data-d` must match its block's `data-d`.

Current terms (Lana, 2026-12-11): up to 7 days needs at least 70% of extensions remaining; up to 14 days needs at least 40%. After 14 days a new full set is required. Lana only does fills on her own sets, never on another artist's work.

**Also update:** the fill FAQ answer ("How often should I book a lash fill?"), the `id="fills"` section, the "How long do lash extensions last?" FAQ and the appointment steps on `lash-extensions-walnut-creek.html`, and the booking service in **Square Appointments**, which is managed separately from the site. Lana updates Square herself (the developer has no access), so tell her what to change there.

### Refills (San Francisco)

San Francisco refills are grouped as "Up to 1 week" and "Up to 2 weeks" (`class="rgroup"` blocks inside `data-studio="sf"`). They are also on `lash-extensions-san-francisco.html` (`id="fills"` section and the fill FAQ answer).

---

## Working hours and days

Hours appear in **five** places on the home page, plus on each service page: the `class="days"` paragraph in the "Book … in …" section, `openingHoursSpecification` in its JSON-LD, and "Mon, Wed, Fri" in the hero chips of the lash extensions page. The San Francisco page has San Francisco hours (hero lead and chip "Tue, Thu", first FAQ answer):

1. **Booking step 2:** the `data-days="…"` attribute on each studio button (search `data-group="location"`)
2. **Booking hint:** the default text of `id="daysHint"`, which should match the Walnut Creek `data-days`
3. **Contact card:** the `class="days"` paragraphs (search `class="contact-card"`)
4. **FAQ:** the "Where and when can I book?" answer
5. **Structured data:** `openingHoursSpecification` in the JSON-LD `<script>` in `<head>`. Use 24-hour `HH:MM` here (for example `"19:00"`) and full English day names (`"Monday"`).

On the page itself, write times in US format, for example `9 am–7 pm`.

---

## Phone number

Displayed as `+1 (628) 946-0049` and linked as `tel:+16289460049`. Search the whole project for `6289460049` to find every place: header menu, booking section, contact card, footer, mobile call button and JSON-LD, on all pages.

Also update the `phone='…'` variable in `site.js` (the "booking message" block). It builds the SMS and WhatsApp links, and it holds digits only, with no `+`.

---

## Booking links (Square)

Each studio has its own Square booking URL.

| Studio | Search for |
|---|---|
| Walnut Creek | `LARVSCFZRRH7C` |
| San Francisco | `qwq980o9ct9uzz` |

Search the whole project for the code. Each URL appears in:

1. The "Where would you like to book?" popup (`id="bm"`), on all pages
2. The `id="bookOnline"` button on the home page (Walnut Creek only; it is the default)
3. The `URLS` object in `site.js`
4. The "Book online" buttons on the service pages (San Francisco link on `lash-extensions-san-francisco.html`, Walnut Creek on the rest)

---

## Addresses

Each address appears in two places:

1. **Contact card:** the visible text and the "Get directions" Google Maps link. The link's `query=` is the URL-encoded address.
2. **JSON-LD:** `streetAddress`, `addressLocality` and `postalCode` in `<head>`
3. **Service pages:** the contact card at the bottom and the `provider` address in the JSON-LD. The San Francisco address is also in the hero lead and the first FAQ answer of `lash-extensions-san-francisco.html`, and the Walnut Creek lash extensions FAQ mentions "16 Jessie St"

---

## Email and Instagram

- **Email:** search `mailto:`
- **Instagram:** search `lana_lash_studio_`. It appears in the contact card, the before/after section, the footer and `sameAs` in the JSON-LD.

---

## Gallery photos (Recent work)

Search for `id="grid"` on the home page. The service pages have their own smaller galleries (search `class="grid"`), with only that service's photos. Each photo is one tile:

```html
<button class="tile" data-cat="ext" data-cap="Lash extensions">
  <img src="images/photo-11.jpg" width="860" height="1147" alt="Close-up of a natural lash extension set" loading="lazy">
  <figcaption>Lash extensions</figcaption>
</button>
```

| Field | Purpose |
|---|---|
| `data-cat` | Home page filter category: `ext` (Extensions), `lam` (Lamination), or both separated by a space (`ext lam`). Service pages have no filter, so the value there doesn't matter. |
| `data-cap` and `<figcaption>` | Caption; keep them the same |
| `width` / `height` | The photo's real pixel size, which prevents the page from jumping while it loads |
| `alt` | Short description for screen readers and search engines |

---

## Before / after slider

Each page with a slider lists its pairs in the `data-ba` attribute of `id="ba"` (search `data-ba=`). It is a JSON list; each entry is one client:

```json
{"b":"images/photo-16.jpg","a":"images/photo-17.jpg","c":"Lash lift"}
```

`b` is the before photo, `a` is the after photo, and `c` is the caption. Both photos of a pair need the same framing and aspect ratio. The attribute is wrapped in single quotes, so don't use `'` inside captions.

The numbered buttons under the slider (`id="baTabs"`) need one button per entry, with `data-i` counting from 0.

To remove a pair, delete its entry from `data-ba` and the **last** numbered button (the numbers must stay 1, 2, 3… without gaps). Then search the whole project for the two file names; if no page uses them any more, delete the files from `images/`. Don't cut pairs from blurry video frames: Lana asked to remove one such pair (see HISTORY, 2026-12-14).

---

## Reviews

Search for `id="qrail"`.

- The first four `<blockquote class="q">` are always visible. Newest reviews go first.
- Reviews with `class="q more-q"` stay hidden until the visitor taps **Show all**. When adding new reviews on top, add `more-q` to the ones they push out of the first four.

If the total number of reviews changes, update the text "Show all 15 reviews" on the button (`id="showAll"`). The script reuses whatever the button says.

The service pages show a few reviews about that service only (search `class="q-rail"`), with no "Show all" button. Add a new review there too if it's about that service.

Each review is a short verbatim excerpt (one to three sentences) of the client's own words. Conventions:

| Field | Rule |
|---|---|
| Name | First name and last initial (`Erica H.`). If the reviewer only has a nickname, use it, or a neutral label such as `Lash lift client`. |
| Source (`class="src"`) | `Google review` only for reviews on the Google Business Profile; otherwise `5★ review`. Instagram messages use the `qtag` label instead of stars. |

Do not add review stars or `aggregateRating` to the JSON-LD: Google ignores self-hosted reviews for a business's own page and may treat them as spam.

---

## Adding a new image

1. Export it as JPEG with a file size under about 200 KB. Sizes used on the site:
   - Gallery tiles: 860 px wide
   - Wide collages (several before/after panels in one picture): 1200 px wide
   - Service page hero (the arch photo top right, `class="page-hero-img"`): 3:4, ideally at least 900 px wide so it stays sharp on Retina screens. It is shown on desktop only.
   - Before/after slider pairs: 17:20 aspect ratio (for example 765 × 901). Crop each half of a side-by-side photo separately, with the same framing, and cut off any "Before"/"After" text baked into the photo: the slider adds its own labels.
2. **Remove metadata (EXIF).** Phone photos can carry the GPS location where they were taken. Re-saving through an image editor that drops metadata, or Pillow (`Image.new` + `paste` + `save`), removes it.
3. Save it as `images/photo-NN.jpg`, using the next free number (the last one used is `photo-46.jpg`).
4. Get its exact pixel size for the `width` and `height` attributes. On a Mac: `sips -g pixelWidth -g pixelHeight images/photo-NN.jpg`

### Videos

Videos live in `videos/` (`videos/sugaring-01.mp4` and so on): MP4 with **H.264** video, muted, no location metadata. iPhone videos are usually HEVC (`.MOV`), which doesn't play in every browser, and are far too heavy (13–17 MB for 15 seconds), so always re-encode them. Targets: hero video 720×1280 at about 1.8 Mbit/s (about 3 MB for 15 s); clips 540×960 at about 1.2 Mbit/s (about 1 MB). macOS `avconvert` alone is not enough: it has no bitrate setting, so even 540p comes out at 9 MB. See HISTORY (2026-12-15) for how the current files were encoded.

Use only Lana's own original files from her phone. Don't use videos downloaded from Instagram or TikTok: they are low resolution (blurry in the hero on Retina screens, which needs about 950 px width), often have captions burned into the picture, and may be someone else's work. If a video she sends looks like that, ask her for the original.

Videos are used in two places. A service page **hero** can show a video instead of a photo (desktop only):

```html
<figure class="page-hero-img"><video data-src="/videos/sugaring-01.mp4" poster="/images/photo-36.jpg" width="720" height="1280" muted loop playsinline preload="none" aria-label="…"></video></figure>
```

The video URL goes in `data-src`, not `src`: `site.js` sets `src` and starts playback only on desktop (where the hero media is visible) and only when the visitor has not turned on "reduce motion". Everyone else sees the `poster`, a still frame saved as `images/photo-NN.jpg` at the video's size. Keep `muted` and `playsinline`, or browsers will not autoplay it.

**Clips** are short videos inside the page, shown on every screen size (on phones too, where the hero is hidden). They sit in a two-column `<div class="clips">` with one `<figure>` per video, written the same way as the hero video (`data-src`, `poster`, `muted loop playsinline preload="none"`). `site.js` downloads and plays each clip only when it scrolls into view and pauses it when it leaves, so a visitor who never scrolls there downloads nothing. With "reduce motion" turned on, clips don't autoplay and show play controls instead. The sugaring page has two clips under "Sugaring or waxing?".

### What to ask Lana for

When asking Lana for new material, give her these rules, so the files don't need fixing later:

- **Send as a file**, not as a normal photo or video: in Telegram, paperclip → File (or Google Drive / AirDrop). Telegram and WhatsApp compress normal photos and videos, and they come out blurry.
- **Photos:** originals from the phone, daylight, no captions, frames or filters. No intimate areas; clients' faces only with their consent.
- **Videos:** vertical, 1080p or 4K (iPhone format "Most Compatible"), 6–15 seconds; they play muted in a loop, so no music or voice is needed. Keep the action in the middle of the frame, because the top and bottom get cropped to the 3:4 arch. No captions, stickers, music, watermarks, speed-ups or filters. Steady (tripod), good light, in her studio.
- Photos come first: the hero video is hidden on phones, photos show everywhere.

Clients' photos and reviews come from Svetlana (she sends them via Telegram/WhatsApp, together with the service shown in each photo). Use her service name for the caption; if she didn't name it, use the general one (`Lash extensions`) rather than guessing the style.

---

## Service pages

The five service pages (listed at the top) target searches like "lash lift walnut creek", "brow lamination walnut creek" or "lash extensions san francisco" (see [HISTORY.md](HISTORY.md)). They are served without `.html`, for example `/lash-lift-walnut-creek` (`cleanUrls` in `vercel.json`).

Each page has, in `<head>`, its own `<title>`, meta description, canonical URL, Open Graph/Twitter tags and JSON-LD blocks: `Service` (with prices in `offers`; the San Francisco page has two, lashes and hair removal) and `BreadcrumbList`. Keep the URL in `canonical`, `og:url`, the JSON-LD and `sitemap.xml` the same.

The hero photo is a `<figure class="page-hero-img">` as the last element of the hero, and the hero `<section>` needs the class `has-img` (`class="page-hero has-img"`) for the two-column layout. Without a photo, remove both. To swap it, change the `<img>` there; on the lash extensions, lash lift, brow and San Francisco pages, also change `og:image`, `og:image:alt` and `twitter:image` in `<head>` (they use the same photo for link previews).

The pages are plain HTML: edit them directly (the script that drafted them is not part of the project).

The header, menu, footer, booking popup and photo viewer are copied into every page. If you change them on one page (for example add a menu item), change them on all pages.

To add another service page, copy the closest existing page, then change: the file name, everything in `<head>`, the content of `<main>`, and the footer `class="page-links"` on **all** pages. Add the page to `sitemap.xml`, and link to it from the matching service on the home page (`class="more-link"` in the Services section).

---

## After any change

1. Check the page locally at phone width and desktop width. See "Running locally" in the [README](../README.md).
2. Update `<lastmod>` in `sitemap.xml` to today's date, for each page you changed.
3. Commit and push to `main`. Vercel deploys automatically within about a minute.
4. Check that it deployed: the new file or text is on lanalashstudio.com, or the commit has a green Vercel status on GitHub (`https://api.github.com/repos/yankevych0210/lanalashstudio/commits/<sha>/statuses`). If after 5 minutes there is no status and the site still shows the old version, Vercel missed the push (it happened once, on 2026-12-15). Either push an empty commit (`git commit --allow-empty -m "Trigger deploy"` and `git push`) or, in the Vercel dashboard, open Deployments → the latest deployment → ⋯ → Redeploy. If Vercel shows a deployment with status Error, the cause is something else: open its build log.
