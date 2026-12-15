# Project history and context

Background that the code doesn't show: who asks for changes, which outside services the site depends on, and what changed and why. Add an entry to the change log for every content update.

---

## People and channels

- **Lana (Svetlana)**: the lash artist and owner of Lana Lash Studio. She sends content changes (prices, photos, reviews, hours) by Telegram or WhatsApp, in Russian. Price changes usually arrive as an image of her printed price list.
- **Developer**: maintains this repository and deploys the site.

Before starting a change, collect everything she sent: the price list image, which photo shows which service (she labels them in the messages, for example "ламинация бровей" = brow lamination, "наращивание" = lash extensions, "ламинация ресниц" = lash lift), and the review screenshots.

---

## Outside services

The site is static, but several facts on it are also stored in outside services. When the matching content changes on the site, check whether the service needs the same change.

| Service | What lives there | Who updates it |
|---|---|---|
| **Vercel** | Hosting. A push to `main` deploys to production; other branches get preview URLs. Web Analytics and Speed Insights are on. | Automatic on push |
| **Square Appointments** | Online booking, one booking page per studio, with its own list of services, prices and durations. **Not synced with the site.** | Lana, in her Square dashboard. The developer has no access: after a price or service change, remind her to update Square. |
| **Google Business Profile** | Listing "Lana Lash Studio", where the Google reviews come from. The "Leave a Google review" button links to it (`g.page/r/CfRpnafaCUF1EBM/review`). The JSON-LD `name` matches the profile name. | Owner |
| **Google Search Console** | The site is verified and indexed; `sitemap.xml` is submitted there. | Developer |
| **Instagram** `@lana_lash_studio_` | Linked from the contact card, the before/after block and the footer. | Owner |

---

## Change log

### 2026-12-15: new before/after pairs, sugaring videos

Lana confirmed the 14-day fill prices (same as before: $90 / $100 / $110 / $130) and sent 4 before/after collages and 2 sugaring videos as files.

- **Before/after:** each collage (PNG, 2160×3840, before on top, after below) was split into two photos, center-cropped to 17:20 and saved at 850×1000 without metadata: `photo-37`/`38` and `photo-39`/`40` (lash extensions), `photo-41`/`42` and `photo-43`/`44` (lash lift). Lana didn't name the services; the captions are the developer's reading of the photos (extension sets look fuller and longer, lifts are curled natural lashes) and should be confirmed with her. Added first in the sliders: home page (now 9 pairs; the numbered buttons wrap to two rows on phones), `/lash-extensions-walnut-creek` (5 pairs), `/lash-lift-walnut-creek` (4 pairs).
- **Videos:** `IMG_1879.MOV` (leg, 1080×1920, 14.7 s, HEVC) became `videos/sugaring-02.mp4`, the new hero video of the sugaring page (720×1280, 3.1 MB, poster `photo-45`). `IMG_1878.MOV` (arm, 720×1280, 11.8 s) became `videos/sugaring-03.mp4` (540×960, 0.9 MB, poster `photo-46`). `sugaring-01.mp4` (Lana at work) was re-encoded to 540×960 (0.55 MB, was 2.9 MB). 03 and 01 are now **clips** under "Sugaring or waxing?", visible on phones too (see CONTENT.md, Videos). Neither source carried location data.
- **How the videos were encoded:** no ffmpeg on the machine, and macOS `avconvert` can't set a bitrate. They were played in Chrome (headless, via puppeteer) and recorded from a canvas with `MediaRecorder` as H.264 MP4 at a set bitrate (`video/mp4;codecs=avc1.640028`, no audio). The result is a fragmented MP4 with the index at the start, which plays and loops in browsers.
- `sugaring-01`'s label no longer says "in her Walnut Creek studio": that video was filmed in a different room (her scrubs have Ukrainian writing), so where it was filmed is unknown. The new videos show the room with the slatted wall.
- Correction to 2026-12-11: one of the two rejected "reels" (13 s, pink light) shows the same slatted wall as Lana's new videos, so it was probably her own work after all. The rejection still stands for quality (352×640, captions burned in).
- **Deploy:** Vercel didn't deploy `d1eb1b4` (no deployment and no status on GitHub after 6 minutes, while Vercel reported all systems operational): the push notification was probably lost. An empty commit (`79e4ec0`, "Trigger deploy") started the deployment, and everything above was checked on the live site. See CONTENT.md, "After any change".
- **Open:** Lana was asked (2026-12-15) to confirm which service each new before/after pair shows: face and green eye = lash extensions, blue and brown eye = lash lift. If any is wrong, move the pair to the other service page and change its caption on the home page.

### 2026-12-14: blurry before/after pair removed

- At Lana's request, the lash lift pair `photo-20`/`photo-21` (607×676, cut from a blurry video) was removed from the before/after slider on the home page (now 5 pairs) and on `/lash-lift-walnut-creek` (now 2 pairs), and the files were deleted.
- Lana asked whether she should send more sugaring videos or only photos. Answer: photos first (they show on phones too, the hero video doesn't), plus 1–2 videos, following the rules now in CONTENT.md ("What to ask Lana for"), sent as files so Telegram doesn't compress them. The person who ran her Instagram had suggested agreeing on video requirements in advance.

### 2026-12-11: Lana's answers, refills back to 14 days, sugaring video

Lana answered the message about the new pages on 2026-12-11.

- **Refills, Walnut Creek:** the second window is back to **up to 14 days** (was 18 for one day): same prices (Classic $90, 2D $100, 3D $110, Mega Volume $130) and at least 40% remaining; after 14 days a new full set is required. Lana has already set 14 days in Square herself. Changed on the home page (tabs, block, note, FAQ) and on `/lash-extensions-walnut-creek` (prices, note, steps, FAQ, JSON-LD).
- **Fills of another artist's work:** Lana doesn't do them, only her own sets. The "may need additional time or a full set" sentence is replaced by "I only do fills on my own sets" everywhere; the FAQ "Can you fill lashes done by another artist?" now answers No and suggests a new full set. This answers open question 2 of the 2026-12-10 refill entry (the rule stays).
- **San Francisco refills** stay as they are (answers open question 1).
- **Sugaring hair length:** at least 5 mm (about 1/5 inch), roughly a grain of rice; was "about 1/4 inch".
- **Sugaring video:** Lana sent a 7.6 s video of herself doing sugaring in the studio (720×1280, H.264, no location data). Saved as `videos/sugaring-01.mp4`; it replaces the stock photo in the hero of `/sugaring-waxing-walnut-creek`, with a still frame `images/photo-36.jpg` as poster. It plays muted and looped on desktop only and not with "reduce motion" (see CONTENT.md, Videos). The stock photo `photo-35.jpg` was deleted. `vercel.json` caches `/videos/` like `/images/`.
- Not commented by Lana (left as they are): brow lamination lasts 4–6 weeks; sugaring paste ingredients; Brazilian vs bikini line; brows paired with a lash lift.
- **Two more sugaring videos** (28 s and 13 s) came the same day and were **not used** and deleted: both looked like reels downloaded from social media (464×848 and 352×640 px, English captions burned in), and the 28 s one, with black gloves, seemed to come from the same source as the stock photo. If they turn out to be Lana's, ask for the originals without captions.
- The 14-day fill prices were confirmed by Lana on 2026-12-15 (same as the former 18-day ones). Sugaring photos are no longer urgent: since 2026-12-15 the sugaring page has video clips on phones too.

### 2026-12-10: no trailing slash

- `vercel.json`: `"trailingSlash": false`, so `/lash-lift-walnut-creek/` redirects (308) to `/lash-lift-walnut-creek` instead of serving a duplicate page.

### 2026-12-10: hero photos on service pages

- `/lash-extensions-walnut-creek`: hero and link preview photo changed from `photo-24` to `photo-07` (wispy set on green eyes), at the developer's request.
- `/sugaring-waxing-walnut-creek`: had no photo (there are no sugaring photos among the client work). It briefly used Lana's portrait (`photo-02`), then `photo-35.jpg`: sugaring paste on a leg, sent by the developer. The source is only 474×842 px, so it was cropped to 3:4 and not upscaled; it is slightly soft on Retina screens.
- `photo-35` (probably stock) was replaced on 2026-12-11 by Lana's own sugaring video, see above.

### 2026-12-10: SEO step 3, three more pages

- New pages `/brow-lamination-walnut-creek`, `/sugaring-waxing-walnut-creek` and `/lash-extensions-san-francisco` (everything done in San Francisco, with San Francisco prices, hours and address; booking goes to the San Francisco Square link). Added to `sitemap.xml`; linked from the Brows and Sugaring items of the home page Services section and from the footer of every page (now 5 links).
- Existing service pages now link to the new ones (San Francisco prices, all brow options) and carry opening hours in their JSON-LD. The hero photo layout is only used when the page has a photo (`page-hero has-img`).
- Prices, hours, address and reviews come from the home page; review excerpts are word for word. **Texts new to the site, already live and waiting for Lana's confirmation:** brow lamination lasts about 4–6 weeks; sugaring paste is sugar, lemon juice and water, removed in the direction of hair growth; hair should be about 1/4 inch long; a Brazilian removes all hair in the bikini area, a bikini line only the edges; many clients pair brows with a lash lift.
- **Search Console, 2026-12-10:** sitemap resubmitted (6 pages found, status Success); indexing requested for all 6 URLs. Before the request the five service pages were "Discovered – currently not indexed" or "URL is unknown to Google"; the home page was indexed. Check again in about a week (URL Inspection or Indexing → Pages); don't re-request in the meantime.

### 2026-12-10: SEO step 2, service pages

- New pages `/lash-extensions-walnut-creek` (full sets + fills) and `/lash-lift-walnut-creek` (lift, tint, brow add-ons), each with its own title, description, canonical URL, `Service` + `BreadcrumbList` JSON-LD, photos, before/after slider, reviews, FAQ and a Walnut Creek booking block. Added to `sitemap.xml`; linked from the home page Services section and from the footer of every page.
- Styles moved from `index.html` into `styles.css` and the script into `site.js`, so all pages share them. `site.js` now checks that each section exists before using it. The home page was compared pixel by pixel before and after the move: no visual change.
- Before/after pairs moved from the script into the `data-ba` attribute, so each page has its own pairs. The "Show all … reviews" label now lives only in the HTML.
- Prices, terms, hours, reviews and photos come from the home page. Texts that were new to the site were confirmed by Lana on 2026-12-10: a lash lift lasts about 6–8 weeks; come to extensions without mascara or eye makeup; the descriptions of each set; lash lift and brow lamination in one visit; the set is chosen together at the start and the client lies with eyes closed; don't remove extensions yourself (removal $20); fills of another artist's work are done sometimes, depending on their condition.

### 2026-12-10: SEO step 1 on the home page

Based on Search Console (last 3 months: 46 clicks, 758 impressions, average position 11.6). Almost all clicks came from the brand name. Service queries got impressions but no clicks: "near me" queries at positions 13–15, "lash lift walnut creek" at 23.9, "eyelash extensions walnut creek" at 26.5. The site never used the word "fill", although "lash fill near me" and "eyelash fill near me" were among the top queries.

- `<title>`: "Lana Lash Studio — Lash Extensions & Lash Lift in Walnut Creek" (was "… Lash Extensions & Sugaring in Walnut Creek & SF").
- Meta, Open Graph, Twitter and JSON-LD descriptions now start with the services and Walnut Creek, and mention lash fills.
- `<h1>` starts with a visible line "Lash extensions, lash lift and brows in Walnut Creek"; the "Lashes and brows that look like you, only rested" headline is unchanged.
- "Refills" → "Fills (refills)" in the price tab, services chip and FAQ; booking option "Refill" → "Lash fill".
- **Next (step 2):** separate pages for lash extensions + fills and lash lift in Walnut Creek. Re-check positions for these queries in Search Console about a month after each change.

### 2026-12-10: refill window 18 days, new photos and reviews

Requested by Lana on 2026-12-08.

- **Refills, Walnut Creek:** the 14-day and 21-day windows replaced by one "Up to 18 days" window: Classic $90, 2D $100, 3D $110, Mega Volume $130, at least 40% of extensions remaining. After 18 days a new full set is required; refills of another artist's work may need extra time or a full set. The 7-day window is unchanged. The refill FAQ answer was updated to match.
  - The old note "Refills are only done after a full set with me" was removed, because the new price list allows refills of another artist's work.
  - San Francisco refills (1 and 2 weeks) were not part of the request and are unchanged.
- **Gallery:** 7 new photos (`photo-24` to `photo-30`), placed first: 5 lash extension sets, 1 brow lamination, 1 lash lift before/after collage.
- **Before/after slider:** 2 new pairs, cut from side-by-side photos: lash extensions (`photo-31`/`32`) and lash lift (`photo-33`/`34`).
- **Reviews:** 7 new reviews added on top (4 from Google: Erica H., Yuliana M., Adriana Q., Alexeevna; 3 from review cards: Madison V., Laura G., a lash lift client). The older 8 now sit behind "Show all 15 reviews".
- All new photos had their EXIF metadata removed.
- **Outside the repo:** Lana was told (2026-12-10) to change the refill to 18 days in Square herself.
- **Open questions** sent to Lana on 2026-12-10, answered on 2026-12-11 (see that entry):
  1. Should San Francisco refills (up to 1 and 2 weeks) also change?
  2. Does the rule "refills only after a full set with me" still apply? It was removed from the site because it contradicts the new note about refills of another artist's work; put it back if she keeps the rule.

### 2026-10-02: Google review button, favicon, structured data

- "Leave a Google review" button next to the reviews.
- JSON-LD business name aligned with the Google Business Profile ("Lana Lash Studio"), `WebSite` schema added, `<title>` aligned with the brand.
- Favicon set rebuilt (`.ico`, 48, 96, 192 px).

### 2026-10-01: SEO, 404, analytics

- Open Graph banner (`images/og-cover.jpg`), 404 page, web manifest and icons.
- San Francisco offers lash extensions, refills, sugaring and waxing (Lana does sugaring/waxing there herself); lamination and brows are Walnut Creek only.
- Vercel Web Analytics and Speed Insights.

### 2026-09-29: launch

- First version of the single-page site: hero, about, services, gallery with lightbox, before/after slider, prices per studio, reviews, booking (Square + SMS/WhatsApp message builder), FAQ.
- "European-trained" positioning (Ukraine, Switzerland, Bay Area), new email, last appointment at 5 pm.
- README, `docs/CONTENT.md` and a proprietary LICENSE.
