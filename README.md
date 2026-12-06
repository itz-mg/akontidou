# Σχολή Ξένων Γλωσσών Ακοντίδου

Bilingual (Greek / English) website for **Akontidou School of Foreign Languages**, Πλειάδων 48, 175 62 Παλαιό Φάληρο, τηλ. 210 981 0888.

- **Greek** is the primary language (`/el`), English is a full translation (`/en`).
- Server-rendered content is not used; the site is a React SPA served by a small **Node.js / Express** server that also exposes a validated contact endpoint and generated `robots.txt` / `sitemap.xml`.
- No tracking, no analytics, no third-party requests until the visitor consents to the map.

---

## 1. Stack

| Concern | Choice |
| --- | --- |
| Runtime | Node.js 20+ (tested on Node 26) |
| Language | TypeScript (strict) |
| UI | React 19 + Vite 6 |
| Routing | React Router 7, `/el` and `/en` trees |
| Styling | Custom CSS design system (`src/styles/*.css`) with tokens, no utility framework |
| Motion | Framer Motion, transform-only reveals, `prefers-reduced-motion` respected |
| Icons | Lucide |
| Validation | Zod schema shared by browser and server |
| Server | Express 4, security headers, CSRF/origin check, rate limiting, SMTP or webhook delivery |
| Fonts | Self-hosted Comfortaa (display, embedded as data URIs) + Manrope (text) + Roboto Mono (data), Greek and Latin subsets only |

---

## 2. Commands

```bash
npm ci            # install from the lockfile
npm run dev       # development server with HMR on http://localhost:3001
npm run typecheck # TypeScript, no emit
npm run build     # typecheck + production build into dist/
npm start         # serve dist/ + API in production mode (PORT, default 3001)
npm run preview   # build, then start
```

`npm run dev` runs Vite in middleware mode inside the Express server, so the API (`/api/contact`), the site and HMR share one port.

---

## 3. Environment

Copy `.env.example` to `.env` (never commit `.env`).

| Variable | Purpose |
| --- | --- |
| `PORT` | Server port (default `3001`) |
| `SITE_URL` | Public origin used for `sitemap.xml` and `robots.txt` |
| `VITE_SITE_URL` | Public origin baked into the client for canonical, Open Graph and hreflang URLs at build time |
| `ALLOWED_HOSTS` | Comma-separated hostnames the **dev** server may answer for (preview environments) |
| `CONTACT_TO` | Mailbox that receives enquiries |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_FROM` | SMTP delivery |
| `CONTACT_WEBHOOK_URL`, `CONTACT_WEBHOOK_TOKEN` | Alternative delivery: POST the enquiry as JSON to a webhook |

### Contact form behaviour

The form is honest about its state:

- `GET /api/contact` returns `{ "configured": false }` until delivery is configured.
- While unconfigured, the page shows a clear notice, the submit button is disabled, and the phone number is offered instead. **No success message is ever shown without real delivery.**
- Once `CONTACT_TO` plus either SMTP or a webhook URL are set, the form enables and posts to `POST /api/contact`.
- Server-side controls: Zod validation, 32 kB JSON limit, `application/json` requirement, same-origin check, honeypot field, 5 submissions per IP per 10 minutes, plain-text email only (no user input in HTML).
- Keep the mailbox in the school's hands: the school must supply the address before it is configured.

---

## 4. Editing content

All copy lives in two typed dictionaries:

- `src/content/el.ts` — Greek (source of truth for the shape)
- `src/content/en.ts` — English, typed as `Content`, so a missing or extra key fails the type check

Business facts (address, phone, coordinates, opening hours, routes, rating, map links) are centralised in `src/lib/site.ts`.

### Photography

The photographs are real ones from the school's own public Instagram,
`@akontidou_school` — classrooms, classwork and celebrations, not
stock. Captions say what each photo shows; nothing is presented as
the school that is not the school.

| Photo | Placement | Source (school's own Instagram) |
| --- | --- | --- |
| Pre Junior's handmade animal alphabet | Home hero | 17 Apr 2024, https://www.instagram.com/p/C53lXYbIpvm/ |
| Yeti, the class mascot, in the classroom | Home, About split | 11 Oct 2024, https://www.instagram.com/p/DA_pSBdulEI/ |
| Michigan ECCE certificates fanned out | Story page figure | 5 Oct 2026, https://www.instagram.com/p/DeHWduRqOQ0/ |
| "THE team" — the four teachers | Story page, teachers section | 10 Nov 2025, https://www.instagram.com/p/DQ4fDJSDH0a/ |
| Bamboo the panda / "English with Bamboo" | Story page, moments gallery | 7 Sep 2026, https://www.instagram.com/p/Dc_WuOSqXS-/ |
| Grammar Pizza Party paper game | Story page, moments gallery | 14 Oct 2026, https://www.instagram.com/p/DeeH1xykfFH/ |
| Juniors' rainbow crafts on the door | Story page, moments gallery | 20 Oct 2025, https://www.instagram.com/p/DQCMgoJCh56/ |

**How they are stored.** The GitHub connector used for this branch can
only push UTF-8 text files, not binary files, so the photos could not be
committed to `public/images/` directly. They are embedded as base64
data URIs in `src/lib/photos-home.ts` (home page) and
`src/lib/photos-story.ts` (story page), split so each lazy-loaded page
carries only its own images. The optimised WebP originals are kept
alongside this work and can be moved into `public/images/` later; the
`<img>` sources would then switch from the data URIs to
`/images/<name>.webp`.

**Approval needed before merging.** Two photos show identifiable
people and are on this unmerged branch for the school to approve:
the team selfie (four adult teachers) and the rainbow crafts (the
children's first names are written on the clouds; no faces are
visible). No close-up portrait of an individual child is used
anywhere, and no photo comes from anywhere other than the school's
own public posts.

**Still a placeholder.** The Open Graph image (`og:image` in
`src/components/Seo.tsx`) is still the old `hero-books.webp` —
*Old books on bookshelf*, Clem Onojeghuo, CC0, via Wikimedia Commons —
because an `og:image` must be a file URL and no binary file could be
pushed on this branch. When the WebP originals are moved into
`public/images/`, point `og:image` at the new hero photo. The other
old editorial files (`about-books.webp`, `dictionary-pages.webp`,
`reading-room.webp`) are no longer referenced anywhere; they remain
in `public/images/` as unused legacy files.

**Not found.** No photograph of the school's exterior / the building
on Pleiádon 48 exists in the school's public posts that could be
downloaded (the Facebook cover photo is a classroom interior and
could not be retrieved through the available tools). The contact
page still shows the map; an exterior photo needs to come from the
school directly.

Do not state unverified facts. The copy avoids founding year, qualifications, prices and exam offerings; it directs those questions to the phone instead. Teacher names are stated only where verified (user confirmation, school posts, or the teachers' own public bios), and Ioanna's surname is not stated anywhere because it has not been confirmed.

---

## 5. Structure

```
src/
  components/     layout, navigation, sections, ui, forms
  content/        el.ts, en.ts, typed dictionaries
  lib/            site facts + routes, i18n context, consent, contact schema
  pages/          Home, Story, Programme, Method, Contact, Faq, Legal, NotFound
  styles/         fonts.css, base.css, sections.css, components.css
server/
  index.ts        Express app, Vite middleware (dev), static serving (prod)
  middleware/     security headers, same-origin check, rate limiting
  routes/         contact API, robots.txt, sitemap.xml
  services/       SMTP / webhook delivery
public/
  fonts/          self-hosted woff2 (Greek + Latin)
  images/         logo + unused legacy editorial photographs (real photos are data URIs in src/lib/photos-*.ts)
  favicon.svg
qa/               screenshots captured during verification
```

---

## 6. SEO

- Unique title and description per page and language.
- Canonical URL per page, `hreflang` `el` / `en` / `x-default`.
- Open Graph and Twitter card metadata, with `/images/hero-books.webp` as the social image.
- `sitemap.xml` generated at request time with hreflang alternates (18 URLs) and `robots.txt` with the sitemap reference.
- JSON-LD `LanguageSchool` with name, address, telephone, geo, opening hours and languages; `BreadcrumbList` on inner pages.
- **The Google rating is displayed as visible content only.** `aggregateRating` and `review` are deliberately absent from structured data because Google does not allow self-serving review markup on an organisation's own site.
- Semantic landmarks, one `h1` per page, descriptive link text, `aria-current` on the active nav item.

---

## 7. Privacy and consent

- Nothing non-essential runs before consent. The only stored preference is the cookie choice (`localStorage`, key `akontidou-cookie-choice-v1`).
- The Google Maps iframe is mounted only after "Load map" or an "accept optional" choice, so Google receives nothing on a first visit.
- Both policy pages are marked as templates to be reviewed and completed by the head of the school or a legal adviser — the school's data-protection email and retention period are explicitly "to be completed".
- The contact form requires an explicit consent checkbox and links to the privacy policy.

---

## 8. Accessibility

- Skip link, semantic landmarks, visible focus rings, 44 px+ touch targets on mobile actions.
- Accordion uses `aria-expanded` / `aria-controls`; the CEFR explorer is a real tablist with arrow/Home/End keyboard support.
- Mobile menu is a labelled `dialog` with Escape to close, focus moved to the close button and body scroll locked.
- Form errors are associated via `aria-describedby`, fields get `aria-invalid`, and status messages live in an `aria-live` region.
- Motion is transform-only and fully disabled under `prefers-reduced-motion`.

Measured colour contrast (WCAG ratio):

| Pair | Ratio |
| --- | --- |
| body ink on ivory | 15.33 |
| secondary text on ivory | 9.55 |
| muted text on ivory | 5.44 |
| gold label on ivory | 4.85 |
| burgundy error text on ivory | 8.29 |
| ivory on navy | 14.63 |
| champagne on navy | 9.23 |

All measured pairs meet WCAG 2.2 AA for normal text.

---

## 9. Verification performed

Run in this workspace on the delivered code:

| Check | Result |
| --- | --- |
| `npm run typecheck` | pass |
| `npm run build` | pass — main JS 490.9 kB (153 kB gzip), CSS 39.3 kB (7.7 kB gzip); secondary pages code-split |
| Production server smoke test | `/`, `/el`, `/en`, `/en/french`, `/el/i-istoria-mas`, `/el/epikoinonia`, `/el/syxnes-erotiseis`, `/el/politiki-aporritou` all `200`; `/api/nope` `404` |
| `robots.txt` / `sitemap.xml` | served, 18 URLs, hreflang alternates present |
| Security headers | CSP, HSTS, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, `nosniff` present |
| `POST /api/contact` valid payload | `200`, payload correctly delivered to a local webhook |
| `POST /api/contact` invalid payload | `400` with per-field errors |
| Cross-origin `POST` | `403 forbidden_origin` |
| Honeypot submission | `200` acknowledged, nothing delivered |
| Rate limit | `429` after 5 submissions from one IP |
| Overflow at 1440 / 1280 / 900 / 390 px | none (scroll width ≤ viewport at all four) |
| Navigation and breakpoints | desktop nav appears at 1216 px, mobile action bar below 768 px, verified in computed styles |
| Language switch | `/el/agglika` → `/en/english`, `<html lang>` updates, translated title |
| Mobile menu | full-viewport dialog, 7 links, Escape closes, body scroll locked, link navigation works |
| FAQ accordion | 4 items, `aria-expanded` toggles |
| CEFR tabs | selection and panel content verified; arrow/Home/End keys implemented |
| Cookie consent | banner shown on first visit, persists choice, map iframe only after consent |
| Inputs | no unlabelled form controls; one `h1` per page; header/main/footer/nav landmarks present |
| Console | no application errors. Development-only HMR WebSocket timeout appears because the cloud preview proxies the page but not Vite's HMR socket; it does not occur in the production build |
| Forbidden name scan | no occurrence of "Αναστασία"/"Anastasia" anywhere in the project |
| Visual review | redesigned screenshots in `qa/` at 1440 px, 900 px and 390 px for home, hero, photography grid, testimonials, story, method, FAQ, programme and contact, plus the mobile menu |
| Typography floor | every `font-size` in the three stylesheets is ≥ 14 px (checked by grep after the rewrite) |
| Greek coverage | Roboto Condensed, Manrope and Roboto Mono all ship Greek subsets; Oswald and IBM Plex Mono were rejected because they do not |

**Not performed** (reported as limitations, not passes): Lighthouse scoring (no Chrome/Lighthouse in this environment), screen-reader walkthrough, Safari/Firefox testing, automated axe scan, and a live test of the map iframe rendering (Google's embed is blocked by some networks; the consent gate and fallback link work regardless). The full-page screenshots in `qa/` were captured with browser automation; hover, focus and scroll transitions were inspected only through computed styles and DOM state.

---

## 10. Missing information required from the school

In December 2026 the placeholder (Lorem ipsum) copy was replaced with final
copy researched from the school's own Facebook page (10-year anniversary reel,
20 August 2026) and Instagram (@akontidou_school — Michigan results, 15 July
2026; "English with Bamboo", 7 September 2026). That research resolved some
items and confirmed others as still missing. The site is deliberately built so
the remaining items can be added without redesign:

**Resolved by research (December 2026):**

- **History** — the school celebrated ten school years in August 2026; the copy says "ten school years", never a founding year (which is only implied, circa 2016, and is not stated).
- **English examinations** — Michigan ECCE (Lower) and ECPE (Proficiency); July 2026 results were 100% passes (11 ECCE, 3 ECPE) with honours in Speaking, Listening and Grammar/Vocabulary/Reading.
- **Activities** — Halloween dress-up, Christmas parties, themed dress-up days, an escape-room activity and the "English with Bamboo" children's course.
- **Social profiles** — Facebook (linked from Instagram) and Instagram @akontidou_school are now linked in the footer.
- **Opening hours** — Monday–Friday 15:30–21:00, confirmed by the school's listings.
- **Address** — confirmed by the user on 6 December 2026: Pleiádon **48** (not 58, as the original school brief said); the site now says 48 everywhere.
- **Teacher team** — names confirmed by the user on 6 December 2026: Elena Akontidou (head of school), Lori Krikorian, Zoi Bar (French) and Ioanna (no surname given for Ioanna). A dedicated teachers section was added to the Story page in December 2026 from the school's own Instagram posts and the teachers' own public Instagram bios: Lori Krikorian (@lorikrikorian) teaches English from Pre Junior to C Senior and is thanked for the STYLE Level 4 success (16 July 2026); her bio gives English Language and Literature plus an MSc in Applications of Psychology in the School Community. Elena Akontidou (@elena_acon) links the school in her bio. Zoi Bar (@zoi.bar, bio: "French teacher") was added as a fourth card at the user's request on 6 December 2026: the school thanked "madame Zoe" for French exam passes (22 July 2026) and tagged her in a Chandeleur crêpe class (18 February 2026). Ioanna's card says plainly that her surname and subject are still to be confirmed. The teacher cards still use typographic monograms (the teachers' Instagram profiles are private), but the section now also shows the school's own "THE team" photo (Instagram, 10 November 2025) above the cards — see §4; it needs the school's explicit approval before merging, as it shows the four teachers' faces. The teachers grid is 2 × 2 on wide screens.
- **French teaching** — French exam passes were congratulated on 22 July 2026, with thanks to "madame Zoe" (Instagram @zoi.bar, bio: "French teacher"), and a Chandeleur crêpe class was held on 18 February 2026. The exam board (DELF/DALF?) is still not stated anywhere public, so the French copy still points to the phone. Zoi Bar is now on the site as the French teacher (see the teacher team item above). Note: her Greek name on the site, Ζωή Μπαρ, is a transliteration — the school's posts call her "madame Zoe"; confirm the Greek spelling with the school.

**Still missing — please confirm with the school:**

1. **Founding year** — only "ten school years" (August 2026) is verified; do not state 2016 without confirmation.
2. **Owner biography and qualifications** for Έλενα Ακοντίδου — the Story page now has a teacher card for her, but no qualifications or longer biography have been verified; her public Instagram bio only links the school.
3. **Teacher team**: Ioanna's surname and subject, native-speaker status for any teacher, and explicit permission to publish the "THE team" photo (Instagram 10 November 2025, now shown above the teacher cards) and the rainbow-crafts photo (children's first names visible on the clouds). Also confirm the Greek spelling of Zoi Bar (Ζωή Μπαρ on the site is a transliteration; the school's posts call her "madame Zoe").
4. **Examinations actually supported this year for French** (DELF / DALF or other) — French exam passes were congratulated in July 2026 (see the resolved item above), but the board name is still not stated anywhere public, so the French copy deliberately points to the phone. No Cambridge/IELTS preparation was found either; only Michigan is verified.
5. **Timetable, group sizes and fees** — deliberately absent; the FAQ points to the phone.
6. **Email address** for enquiries — required before the contact form can be enabled.
7. **Data-protection contact and retention period** for the privacy policy.
8. **Authentic photographs** — real school photos from the school's Instagram are now on the site (see §4), but an exterior photo of the building is still missing, and the two photos showing identifiable people need explicit approval (see item 3). The Open Graph image is still the old books photo until the WebP originals are moved into `public/images/`.
9. **Google rating** — the site shows 4.9 / 5 from 17 reviews (from the school brief); no independent Google rating was found in public search in December 2026. Please confirm it is current.
10. Approval of the two policy pages by the school or its legal adviser.

---

## 11. Known limitations

- The contact form is intentionally inactive until `CONTACT_TO` and an SMTP/webhook destination are configured.
- Meta tags and structured data are applied client-side. Google renders JavaScript, but a pre-rendering/SSR step would be more robust for social crawlers.
- The Google Maps embed uses the keyless `output=embed` endpoint; there is no paid Maps API key.
- Rate limiting is per process and in memory — correct for a single Node instance.
- The site needs a Node runtime. `dist/` alone is static, but the contact API is Express-based, so a static-only host or Cloudflare Workers would require porting `server/routes/contact.ts`.
- No analytics by design; adding one later requires a new consent category and an update to the cookie policy.

---

## 12. Design notes

In December 2026 the theme was rebuilt in the style of the Bubblo preschool template, at the user's request (live preview https://netmakers.pl/bubblo-wm/). The design *language* is inspired by Bubblo — rounded shapes, bright colours, jelly buttons, sticker cards, floating bubbles and bouncy motion — but every line of CSS, every illustration decision and all artwork are original to Akontidou: none of Bubblo's template code, characters (Bubbo, Tilly, Rexo, Momo, Zig, Lulu, Crumb), illustrations or text was copied or reused. The copy was deliberately shortened to about half its previous length and made playful in the same month — short sentences, no formal filler — and two home-page sections were removed (the four-value philosophy block, which duplicated the Method page, and the stock-photo gallery). The home page is now: hero, information band, about split, English and French sections with the CEFR register, two short school moments, and the contact band.

- **Palette (exact):** cream paper `#FFF8EC`, white `#FFFFFF`, ink `#22304F`, navy `#193650` (header and footer, so the white-lettered logo stays visible), sky `#38BDF8` / sky-soft `#DFF3FF`, sun `#FFC93C` / sun-soft `#FFF1C4`, coral `#FF7A59` / coral-dark `#E85A38`, mint `#7ED9A7` / mint-soft `#DDF5E7`, grape `#A78BFA` / grape-soft `#EAE4FF`, surface `#FFEDD1`, muted `#5A6B84`, line `rgba(34,48,79,.16)`, highlight `#FFC93C`. Rounded corners everywhere: 14 px inputs, 22 px cards, 32 px panels, pill buttons. Cards carry a flat offset "sticker" shadow (`5px 5px 0 rgba(34,48,79,.1)`).
- **Type:** Bubblo's own fonts (Baloo 2, Nunito) ship no Greek glyphs, which a Greek-primary site cannot accept — verified against Google Fonts. The display face is therefore **Comfortaa**, a rounded face with a genuine Greek subset (U+0370-03FF), embedded in `fonts.css` as base64 data URIs because the GitHub connector can only push UTF-8 text, not binary woff2 files; it stays self-hosted with no third-party requests. Body copy is **Manrope** and data is **Roboto Mono**, both with Greek and Latin subsets. No text falls below 14 px.
- **Structure:** a fixed 76 px navy header everywhere (transparent over the hero, navy after 40 px of scroll and on inner pages) with a softly rounded bottom edge; a full-bleed photographic hero with floating CSS bubbles and a sunshine sticker highlight on the accent line; a navy four-item information band; an asymmetric about split with a tilted sticker photo; white English and sky-blue French sections with pill CEFR tabs; three short method pillars; a sunshine testimonial panel; and a navy contact band and footer. Sections run edge to edge where the composition calls for it, inside a 1320 px measure otherwise.
- **Motion:** hero lines rise 16 px over 700 ms, the hero image settles from 1.03 over 1.4 s, bubbles drift 18 px on a 7 s loop, buttons squish on hover with a bouncy ease, cards lift 2–4 px on hover, sections reveal 18 px on entry, underlines animate and photographs scale 1.02 on hover. All of it is disabled under `prefers-reduced-motion`.
- **Imagery:** real photographs from the school's own Instagram (classroom, classwork, certificates, team, celebrations) — see §4 — instead of invented school photos. The Open Graph image is still the old books photo; see §4.
