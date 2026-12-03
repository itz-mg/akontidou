# Akontidou School of Foreign Languages — site

The school's site: English and French in Palaio Faliro, from A1 to C2, for
children, teenagers and adults. The design system comes from the Lingotree
template (lilac-free navy stage, sticker wordmark, white window card, squircle
radii); the palette, information and photography come from the school.

| Route | Screen |
| --- | --- |
| `/` | Home: hero with draggable tag pile, school facts, introduction from the head of school, programmes, the four principles, school photography, call CTA |
| `/courses` | Both programmes compared, plus the full English class ladder (Baby Language to Proficiency) |
| `/courses/english` | English programme: what it covers, A1–C2 levels, class ladder, certificates, who it is for |
| `/courses/french` | French programme: what it covers, A1–C2 levels, certificates, who it is for |
| `/method` | The five principles, how enrolment starts, CEFR levels |
| `/story` | The school, its philosophy, its space and its people |
| `/faq` | The questions families ask most |
| `/contact` | Contact form, phone, address, opening hours, Google rating and the school on the map |

Anything else shows the 404 page.

## Where things live

- **School details and copy**: `src/content.ts` — name, owner, phone, address,
  hours, Google rating, programmes, the English class ladder, CEFR levels,
  FAQ and page copy. Nothing on the site should contradict it.
- **Palette and tokens**: `src/styles.css` (`@theme static`). Paper `#f8f7f3`,
  ink `#172c42`, navy stage `#193650`, slate accent `#527b98`, warm sand
  `#f0ede6`, highlight `#c4a879`.
- **Components**: `src/components/` (Button, Pill/Chip/Badge, Field controls,
  Accordion, FitWord, Mark, PillPile, PageShell, Nav, Footer).
- **Screens**: `src/pages/`.
- **Images**: every image goes through `IMAGES` in `src/lib/images.ts`; the
  files are in `public/images/`.
- **API**: `src/worker/index.ts` exposes `GET /api/health` and
  `POST /api/contact` (`{ name, email, topic, message }` → 201 `{ ref }`), with
  the shared rules in `src/shared/validation.ts`. Messages are validated but
  not stored: connect the route to an email provider or a D1 table.

## Develop

```sh
bun install
bun run dev        # http://localhost:5329
bun run typecheck
bun run build
```
