# Lingotree: language school site

A playful, lilac-staged site for a language school: a giant sticker wordmark,
a white window card that holds every page, and a heap of draggable feature
tags in the hero. Ten screens, all working:

| Route | Screen |
| --- | --- |
| `/` | Home: hero with draggable tag pile, stats, languages, how it works, feature bento (playable pronunciation lab), teachers, reviews marquee, CTA |
| `/courses` | Catalogue with search and language, level and format filters (kept in the URL), save to My lessons |
| `/courses/:slug` | Course page: outcomes, syllabus, teacher, group picker and enrolment modal |
| `/method` | Teaching method, a week at the school, CEFR level tabs |
| `/teachers` | Teacher grid with language filter and a profile modal (`?teacher=slug`) |
| `/pricing` | Plans with monthly / by-term toggle, comparison table, FAQ |
| `/placement` | Twelve-question can-do placement test, scored by the Worker, result saved |
| `/trial` | Three-step free-trial booking: language and level, place and time, details |
| `/account` | My lessons: device sign-in, bookings with cancel, level, speaking-plan ticks, saved courses |
| `/contact` | Contact form, school details and an illustrated map |
| `/styleguide` | The design system, rendered by the real components |

Anything else shows the 404 page.

## Where things live

- **Copy and seed data**: `src/content.ts` (every string, languages, courses,
  teachers, plans, FAQ, placement questions, hero tag positions).
- **Tokens and keyframes**: `src/styles.css` (`@theme static`). Colours,
  radii, shadows, easing and durations; the `wordmark`, `stage-dots` and
  `panel-dots` utilities.
- **Components**: `src/components/` (Button, Pill/Chip/Badge, Field controls,
  Segmented, Accordion, Modal, Toast, EmptyState, Skeleton, FitWord, Mark,
  PillPile, cards, PageShell, Nav, Footer).
- **Screens**: `src/pages/`.
- **Images**: every image goes through `IMAGES` in `src/lib/images.ts`. The
  files in `public/images/` are generated placeholders; replace them with your
  own photography (same file names) or point the keys at new URLs.
- **Visitor state**: `src/lib/store.tsx` keeps sign-in, bookings, placement
  result, saved courses and plan ticks in `localStorage` (`lingotree:v1`).

## Worker routes

`src/worker/index.ts`, validated with the same rules as the forms
(`src/shared/validation.ts`, `src/shared/slots.ts`):

| Route | Body | Returns |
| --- | --- | --- |
| `GET /api/health` | | `{ ok: true }` |
| `GET /api/courses` | | course summaries |
| `POST /api/trial` | language, level, format, date, time, name, email, phone?, goal? | 201 `{ ref }` or 422 field errors |
| `POST /api/enrol` | course, session, name, email | 201 `{ ref }`; 422 when the group is full |
| `POST /api/placement` | language, answers (12 × 0/1/2) | `{ level, score, max }` |
| `POST /api/contact` | name, email, topic, message | 201 `{ ref }` |
| `POST /api/subscribe` | email | `{ ok: true }` |
| `POST /api/signin` | name, email | the normalised student |

Bad JSON returns 400, invalid fields 422, unknown `/api/*` a JSON 404. Nothing
is stored server-side: connect the routes to your booking system, an email
provider or a D1 table, and swap the device sign-in for Sign in with Freebuff
when you add real accounts.

## Develop

```sh
bun install
bun run dev        # http://localhost:5329
bun run typecheck
bun run build
```

The style guide is at `/styleguide` and linked from the footer.
