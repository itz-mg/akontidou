# SEO launch checklist — Akontidou School of Foreign Languages

For the day the real domain goes live. The site itself is already
prerendered with per-page titles/descriptions, canonical + hreflang,
Open Graph and LanguageSchool structured data; this list is everything
around it. School facts used below: Πλειάδων 48, 175 62 Παλαιό Φάληρο,
tel. 210 981 0888, Mon–Fri 15:30–21:00.

## 1. Domain + environment

- [ ] Point DNS at the host (apex + `www`), HTTPS certificate active.
- [ ] Decide the canonical host (apex **or** `www`) and 301-redirect the
      other one to it. Never serve the site on both.
- [ ] Set **`SITE_URL=https://<domain>`** on the server (Express) and
      **`VITE_SITE_URL=https://<domain>`** at build time. No trailing
      slash, no `/akontidou` suffix — the code uses these values exactly
      as given for canonical, OG, JSON-LD, robots and sitemap URLs.
      On a purely static host (e.g. Vercel) `VITE_SITE_URL` at build
      time is mandatory, because there is no server to fill in the base.
- [ ] Rebuild + redeploy, then spot-check:
      `curl https://<domain>/el | grep -E 'canonical|og:url'`,
      `curl https://<domain>/robots.txt`, `curl https://<domain>/sitemap.xml`
      — every URL must be on the real domain, none may contain
      `/akontidou` or `__SITE_BASE__`.
- [ ] Keep the old subpath deployment
      (`hosting.mgservers.dpdns.org/akontidou/`) from competing: either
      take it offline or 301 it to the new domain once the domain is
      live. Two indexable copies split ranking signals.

## 2. Google Search Console

- [ ] Add the domain property (DNS TXT verification covers apex + www
      and both http/https).
- [ ] Submit `https://<domain>/sitemap.xml`.
- [ ] URL-inspect `/el`, `/el/agglika`, `/el/gallika`, `/el/epikoinonia`
      → "Request indexing" for each.
- [ ] Check Coverage/Pages after ~1 week: all 18 URLs (9 el + 9 en)
      indexed, no "duplicate without canonical" or hreflang errors.
- [ ] Same in **Bing Webmaster Tools** (import from Search Console).

## 3. Google Business Profile (the map pack — biggest local factor)

- [ ] Claim/verify the existing profile for the school at Πλειάδων 48
      (the site already links its Place ID).
- [ ] Primary category: **Language school** (Σχολή ξένων γλωσσών);
      add secondary categories only if they truly apply.
- [ ] Name exactly as on the site: «Σχολή Ξένων Γλωσσών Ακοντίδου» —
      no keyword stuffing in the name (suspension risk).
- [ ] Address, phone **210 981 0888**, hours **Mon–Fri 15:30–21:00**,
      website = `https://<domain>/el`. Must match the site character
      for character (NAP consistency).
- [ ] Photos: exterior/storefront first, then classrooms, teachers,
      student work (with permission). Add a few every term.
- [ ] Services list: Αγγλικά (παιδιά/έφηβοι/ενήλικες, Proficiency,
      ECCE/ECPE), Γαλλικά (Α1–Γ2, DELF/DALF as applicable).
- [ ] Reviews: create the short review link, put it on a small card/QR
      at reception, and ask happy parents after exam results. Reply to
      every review, in Greek, within a few days. Never buy reviews.
- [ ] Post updates (enrolment periods, exam successes) roughly monthly.

## 4. Local citations (same NAP everywhere)

- [ ] Facebook page + Instagram (@akontidou_school): website link set
      to the new domain, address/phone/hours identical.
- [ ] Greek directories: vrisko.gr, xo.gr, 11888.gr, e-table/e-food
      style listings don't apply — focus on education/local ones and
      the Palaio Faliro municipality/business listings if available.
- [ ] Any school-listing sites that already mention Ακοντίδου: ask them
      to link to the new domain instead of a social profile.

## 5. Redirects

- [ ] If any old URL ever circulated (old site, printed material, QR
      codes), 301 each old path to its closest new page — not all to
      the homepage.
- [ ] `http://` → `https://`, non-canonical host → canonical host,
      `/` → `/el` (already handled by the server/Vercel config).

## 6. After launch (monthly, 15 minutes)

- [ ] Search Console: queries report — watch «σχολή ξένων γλωσσών
      παλαιό φάληρο», «φροντιστήριο αγγλικών παλαιό φάληρο», «αγγλικά
      παλαιό φάληρο», «γαλλικά παλαιό φάληρο» positions/clicks.
- [ ] Business Profile insights: calls, direction requests, photo views.
- [ ] New reviews answered; hours updated for holidays/summer.
- [ ] One fresh, genuinely useful page or update per term (exam dates,
      new groups, summer programme) beats any technical trick.
