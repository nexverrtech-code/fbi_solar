# FBI Solar and Water Renewable Energy Solutions — website

Static, prerendered corporate website for **FBI Solar and Water Renewable Energy Solutions**,
Thindal, Erode, Tamil Nadu.

- React 19, Vite, TypeScript, Tailwind CSS v4, React Router, Motion, Lucide, React Hook Form + Zod
- Every route is prerendered to plain HTML at build time, so pages load fast and search engines read the full content.
- There is no backend, database or paid API. Enquiry forms build a WhatsApp (`wa.me`) or email (`mailto:`) message,
  and nothing is sent until the visitor presses send in their own app. Nothing is stored in the browser.

---

## 1. Quick start

Requirements: Node.js 22 or newer.

```bash
npm install
```

```bash
npm run dev
```

Opens the dev server at http://localhost:5173.

```bash
npm run build
```

Type-checks, builds and prerenders every page into `dist/`.

```bash
npm run preview
```

Serves `dist/` at http://localhost:4173. It uses the same clean URLs, 404 page, compression and
security headers as production.

| Script              | What it does                                                         |
| ------------------- | -------------------------------------------------------------------- |
| `npm run dev`       | Development server with hot reload                                   |
| `npm run build`     | Type-check, build, prerender pages, write `sitemap.xml` + `robots.txt` |
| `npm run preview`   | Serve the production build locally                                   |
| `npm run typecheck` | TypeScript check only                                                |
| `npm run images`    | Convert photos in `photos/` into optimised WebP + social JPEG        |
| `npm run assets`    | Regenerate favicons, logo PNGs and the default social image          |

---

## 2. Environment variables

Copy `.env.example` to `.env` (or set them in the hosting dashboard). All values end up in the
public site, so never put secrets here.

| Variable                         | Required        | Notes |
| -------------------------------- | --------------- | ----- |
| `VITE_SITE_URL`                  | **Yes, before launch** | Final domain, no trailing slash, e.g. `https://www.fbisolarwater.in`. Used for canonical URLs, Open Graph, JSON-LD, sitemap and robots.txt. The build prints a warning while it is still `https://www.example.com`. |
| `VITE_WHATSAPP_NUMBER`           | Optional        | Official WhatsApp number, digits only, `91` + 10 digits (e.g. `9198XXXXXXXX`). **While empty, every WhatsApp button is disabled** and visitors are offered email instead. |
| `VITE_PHONE_NUMBER`              | Optional        | Official phone number as displayed, e.g. `+91 98XXX XXXXX`. While empty, no phone number is shown anywhere. |
| `VITE_GOOGLE_SITE_VERIFICATION`  | Optional        | The `content` value of Google Search Console's HTML-tag verification. |

Rebuild after changing any of them.

---

## 3. Before launch: placeholders to fill

These are deliberately left empty or generic. **Do not invent values.** Get them from the owner.

- [ ] **Domain** → `VITE_SITE_URL`
- [ ] **Official WhatsApp number** → `VITE_WHATSAPP_NUMBER`
- [ ] **Official phone number** → `VITE_PHONE_NUMBER`
- [ ] **Real photos** of the company's work, to replace the stock photos (section 4)
- [ ] **Owner review of content**:
  - Product and service list in `src/data/products.ts` and `src/data/services.ts`. Confirm every item is actually offered.
  - About page copy in `src/pages/About.tsx`.
  - Terms & Conditions (`src/pages/Terms.tsx`), especially the Erode jurisdiction clause. Have it checked by the owner or their adviser.
  - Privacy Policy (`src/pages/PrivacyPolicy.tsx`)

Verified business details are kept in one place: `src/data/company.ts`.

---

## 4. Replacing the photos

The current photos are free-licence Unsplash stock photos (see [CREDITS.md](CREDITS.md)). They are
labelled "Representative image" on the site and are **not** company projects.

To use the company's own photos:

1. Put the originals (JPG/PNG, ideally 1600px wide or larger, landscape) in
   `photos/solar/` or `photos/water/`, using the same names as the current files.
   For example, `photos/solar/residential-rooftop-solar.jpg`.
2. Run `npm run images`. It writes `public/images/<folder>/<name>-640.webp`, `-960.webp`,
   `-1280.webp` and `<name>-og.jpg` (1200×630, for social sharing).
3. In `src/data/images.ts`, update the `alt` text to describe the real photo. Once a photo shows
   the company's own work, set `illustrative: false` so the "Representative image" label disappears.
4. `npm run build`.

Only use photos the company owns or has permission to use. Never use competitors' photos.

## 5. Adding real projects

The Projects page is **unpublished** while `src/data/projects.ts` is empty: no page, no menu link,
no home-page section and no sitemap entry. Add only genuine completed work:

1. Add the photos to `photos/projects/` and run `npm run images`.
2. Add entries to the `projects` array in `src/data/projects.ts` (there is an example in the file).
   Each project is shown as a short case study. The optional `capacity`, `requirement`, `solution`
   and `workDone` fields are displayed only when filled in, so leave out anything not verified.
3. Rebuild. The `/projects` page, menu link, home section and sitemap entry switch on automatically.

Do not add testimonials, ratings, capacities or customer names without the customer's written permission.

---

## 6. Deployment

Build command `npm run build`, publish directory `dist`. Each route is written as `about.html`,
`solar/residential.html` and so on, and the hosts below serve them at clean URLs (`/about`).
Unknown URLs receive `dist/404.html` with a real HTTP 404 status.

### Netlify
`netlify.toml` is included. Connect the repository, set the environment variables under
*Site configuration → Environment variables*, and deploy. Security headers come from `public/_headers`.

### Cloudflare Pages
Framework preset: *None*. Build command `npm run build`, output directory `dist`, and set
`NODE_VERSION=22` plus the `VITE_*` variables. `public/_headers` is applied automatically.

### Cloudflare Workers (static assets)
`wrangler.jsonc` is included. Build command `npm run build`, deploy command `npx wrangler deploy`.
Set the `VITE_*` variables as **build** variables. The config serves `dist` with clean URLs,
`dist/404.html` as a real 404, and `public/_headers` for security and cache headers. Keep the
file in the repository: without it, `wrangler deploy` auto-configures the project with the
Cloudflare Vite plugin, which breaks the prerender step (`Cannot find module dist-ssr/entry-server.js`).

### Vercel
`vercel.json` is included (clean URLs, no trailing slash, the same security headers). Framework
preset *Other*, output directory `dist`.

### Custom domain and HTTPS
1. Add the domain in the hosting dashboard and create the DNS records it shows at the registrar.
2. HTTPS certificates are issued automatically by all three hosts. Wait until it is active.
3. Pick one canonical host, preferably `www.` or the bare domain, and redirect the other to it in the dashboard.
4. Set `VITE_SITE_URL` to exactly that canonical origin and redeploy.
5. HSTS is already sent by the headers. Only consider HSTS preload once HTTPS works on every subdomain.

### Security headers
`public/_headers` and `vercel.json` set the following:
- A strict Content-Security-Policy with no inline scripts and no third-party scripts. Framing is allowed only for the Google Maps embed, which loads on click.
- HSTS, `X-Content-Type-Options`, `X-Frame-Options: DENY`, `Referrer-Policy` and `Permissions-Policy`.
- Long-term caching for hashed assets.

If you add any third-party script or embed, update the CSP in **both** files.

---

## 7. Google Search Console

1. Open https://search.google.com/search-console and add a **Domain** property (DNS TXT record,
   recommended) or a **URL-prefix** property.
2. For URL-prefix with HTML-tag verification, copy the `content` value into
   `VITE_GOOGLE_SITE_VERIFICATION`, rebuild, deploy, then press *Verify*.
3. Submit the sitemap: *Sitemaps → Add* `https://<your-domain>/sitemap.xml`.
4. Use *URL Inspection* on the home page and a product page, then *Request indexing*.
5. Create or claim the **Google Business Profile** (the existing listing is
   https://share.google/rxNkwXDryGcE8UydP). Keep the name, address and phone **exactly** the same
   as on the website.

---

## 8. SEO checklist

Already done in the code:
- [x] Unique `<title>` and meta description for every page (`src/data/seo.ts`)
- [x] Canonical URL, Open Graph and Twitter tags, plus a 1200×630 social image per page
- [x] Exactly one `<h1>` per page and a logical heading order
- [x] JSON-LD: Organization + LocalBusiness, WebSite, Service, ItemList, BreadcrumbList and FAQPage
      (no fake ratings, reviews or prices)
- [x] `sitemap.xml` and `robots.txt` generated at build time from the same route list
- [x] Prerendered HTML: content is readable without JavaScript
- [x] Real 404 status with a `noindex` page for unknown URLs
- [x] Descriptive alt text, responsive WebP images and a preloaded hero image
- [x] Internal links between categories, products, support and contact

To do after launch:
- [ ] Set `VITE_SITE_URL`, then check that canonical and OG URLs in the page source show the real domain
- [ ] Verify Search Console and submit the sitemap
- [ ] Keep name, address and phone consistent across the site, Google Business Profile and directories
- [ ] Replace stock photos with real ones and add genuine projects as they are completed
- [ ] Test rich results at https://search.google.com/test/rich-results
- [ ] Re-run Lighthouse / PageSpeed Insights on the live domain

---

## 9. Measured results

The Lighthouse figures previously recorded here (all 100, 11 December 2026) were measured on the
**earlier design** and no longer apply. The December 2026 redesign has not been measured with
Lighthouse yet. Measure it before quoting any score:

```bash
npm run build && npm run preview
```

```bash
npx lighthouse http://localhost:4173/ --preset=desktop --view
```

Targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+, LCP ≤ 2.5 s, CLS ≤ 0.1.
Scores on the live host will differ with its network and CDN. Re-measure after deploying.

---

## 10. Design system and page structure

"Earth & Energy" design, defined in `src/styles/globals.css` (`@theme` tokens):

| Token          | Value     | Use                                   |
| -------------- | --------- | ------------------------------------- |
| `forest`       | `#103D32` | Brand, primary buttons, dark sections |
| `gold`         | `#D8A83D` | Solar accents (`gold-700` for text on light backgrounds) |
| `water`        | `#167BA7` | Water accents (`water-700` for text on light backgrounds) |
| `ivory`        | `#F4F1E8` | Main background                       |
| `ink`          | `#202A25` | Body text and headings                |
| `muted`        | `#586577` | Secondary text (the brief's `#64748B`, deepened slightly to pass WCAG AA on ivory) |
| `line`         | `#E2E8E4` | Hairlines and borders                 |

Headings use Manrope, body text Inter (both self-hosted through Fontsource). Motion is CSS for
the hero and photo reveals and Motion for React for menus and scroll reveals; everything respects
`prefers-reduced-motion`.

Home page (`src/pages/Home.tsx`):

1. `DualElementHero`: both solar and water visible at once (60:40, the hovered or focused panel widens) and the trust strip
2. `EditorialSolutions`: one composition per category; hovering or focusing a product link crossfades the photo
3. `IndustriesServed`: homes, commercial buildings, factories, institutions
4. `CompanyIntroduction`: about, "Since 2014", four values and the `CustomerJourney` timeline
5. `ProjectsShowcase`: case studies, shown only when `src/data/projects.ts` has genuine entries
6. `ContactCTA variant="full"`: business contact, email, address, directions

Inner pages share `PageBanner` (compact intro with an optional photo), `ProcessSteps` (connected
timeline), `Accordion` and `Tabs` (product detail pages), and `ContactCTA` (compact closing band).

---

## 11. Project structure

```
src/
  config/site.ts         environment-driven settings (domain, WhatsApp, phone)
  data/                  company details, products, services, FAQs, images, SEO, projects
  components/            layout, UI, forms, home sections, SEO + JSON-LD
  pages/                 one file per route
  routes.tsx             route table with code-split pages
  entry-server.tsx       server render used by the prerender step
scripts/
  prerender.mjs          writes HTML per route, sitemap.xml, robots.txt
  serve.mjs              local production server
  optimize-images.mjs    photo → WebP pipeline
  generate-assets.mjs    favicons / logo / default social image
public/
  _headers               security + cache headers (Netlify / Cloudflare)
  images/                optimised images
```
