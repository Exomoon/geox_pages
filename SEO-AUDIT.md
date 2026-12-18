# SEO & Performance Audit — GeoX (`geox.dev`)

**Branch:** `feature/company-rebrand` (local only — live `main` unchanged by rebrand)  
**Audit & Verification Date:** 2026-11-28 (Company registration update: 2026-12-18)  
**Verified Local URL:** `http://127.0.0.1:8088/`

---

## 1. Summary of Findings (Existing vs Missing vs Actual Errors)

### A. Existing Functionality (Working at Baseline)
- Clean semantic `<html lang="en">` / `<html lang="sv">` documents (`index.html`, `sv.html`, `sealevel.html`, `sealevel-sv.html`, `sentinel.html`, `sentinel-sv.html`, `mars.html`, `gis-etl-workflow.html`).
- Single `<h1>` on all indexable main pages.
- Static HTML rendering with zero client-side hydration blocking crawlers; `products.js` is not required for initial DOM crawlability.
- Working `robots.txt` (`Allow: /`, pointing to `https://geox.dev/sitemap.xml`).
- `CNAME` (`geox.dev`) resolving live via GitHub Pages (`200 OK`, `www.geox.dev` redirecting `301 -> https://geox.dev/`).
- Descriptive `alt` attributes present across existing `<img>` tags.

### B. Missing Functionality Identified During Audit
- **`hreflang` annotations missing completely (`0` across all 12 HTML files):** Language pairs (`index.html` ↔ `sv.html`, `sealevel.html` ↔ `sealevel-sv.html`, `sentinel.html` ↔ `sentinel-sv.html`) had no reciprocal `hreflang` or `x-default` links, and `sitemap.xml` lacked `xhtml:link` alternates.
- **Homepages missing `og:image` / `twitter:image` & `og:locale`:** `index.html` and `sv.html` lacked social preview images.
- **Normalized Schema.org `@graph` missing:** Only basic `ProfessionalService` + nested `Person` existed on homepages, without `@id` linking between `Organization`, `Person` (`Ronnie Utter`), `WebSite`, `WebPage`, `Service`, `SoftwareApplication` (`Restidsanalys`), and `CollectionPage` (`GeoX Labs`).
- **Missing `width` & `height` attributes on images (`8/8` on homepages, `3/3` on `mars.html`, `15/15` on `sentinel*.html`):** Risked Cumulative Layout Shift (CLS) on below-the-fold lazy images.
- **Missing modern WebP compression:** Showcase preview images were served as large uncompressed `.png`/`.jpg` files (`restidsanalys-preview.png` `2,166.7 KB`, `sentinel-preview.png` `2,524.7 KB`, `krisgis-preview.png` `688.1 KB`, `valatlas-preview.png` `677.8 KB` — ~`7.9 MB` combined).
- **Suboptimal homepage title length & target query coverage:** Initial titles (`69` / `68` chars) and descriptions (`194` / `166` chars) exceeded ideal Google SERP truncation bounds and lacked concise query alignment for FME/GIS consulting in Sweden and internationally.

### C. Actual Errors Identified During Audit
1. **Broken script & social image in [`gis-etl-workflow.html`](gis-etl-workflow.html):**
   - `<script src="theme.js"></script>` referenced a missing local file (`404`).
   - `og:image` & `twitter:image` pointed to `https://geox.dev/assets/og_image.png` (`404` on disk/live).
   - Heading hierarchy skipped `<h2>` directly from `<h1>` to `<h3>`.
2. **Canonical mismatch on English homepage:** `index.html` used `https://geox.dev` (no trailing slash) while `sitemap.xml` and `www.geox.dev` `301` redirect targeted `https://geox.dev/`.
3. **Uncontrolled indexation risk on redirect stub & iframe embeds:**
   - [`palaeocoast.html`](palaeocoast.html) (`0`-second meta refresh redirect) lacked `<meta name="robots" content="noindex, follow">`.
   - `viewer/sentinel/project.html` was marked `index,follow` without a canonical tag, and `viewer/sealevel/index.html` / `viewer/sentinel/index.html` lacked `noindex, follow` and base canonicals to prevent query-string duplicate indexing (`?embed=1&lang=en...`).
4. **Cross-page anchor gap on Swedish home:** `sealevel-sv.html` linked to `sv.html#projekt`, which previously had no matching `#projekt` anchor on `sv.html`.

---

## 2. Implemented Improvements (Local Branch `feature/company-rebrand`)

1. **Titles, Descriptions & Natural SEO Positioning:**
   - Updated [`index.html`](index.html) title to **`GeoX | GIS, FME, Spatial Analysis & Data Integration`** (`52` decoded chars) and meta description to **`Where location meets data. Specialist consultancy in GIS, FME, spatial analysis, data integration and software engineering – GeoX Sweden AB.`** (`143` chars).
   - Updated [`sv.html`](sv.html) title to **`GeoX | GIS, FME, Geografisk Analys & Dataintegration`** (`52` decoded chars), Swedish slogan to **`Tekniken bakom kartan.`**, and meta description to **`Tekniken bakom kartan. Specialistkonsult inom GIS, FME, geografisk analys, dataintegration och systemutveckling – GeoX Sweden AB.`** (`130` chars).
   - Uses **`GeoX`** as the primary visual brand (logo remains `GeoX`) and **`GeoX Sweden AB`** (`559613-7322`) as the legal entity in About, Footer and JSON-LD, without displaying unverified VAT or F-tax claims.
   - Integrated priority English/Swedish terms naturally inside Services, Products and About without keyword stuffing, hidden text or bloating the visual hierarchy.
2. **Structured Data Entity Graph (`@graph` JSON-LD):**
   - Built unified Schema.org graphs in `index.html` and `sv.html` using stable `@id` identifiers (`#person`, `#organization`, `#website`, `#webpage`, `#service`, `https://restidsanalys.se/#software`).
   - `Organization` uses `name: "GeoX"`, `legalName: "GeoX Sweden AB"`, `identifier: "559613-7322"`, `addressLocality: "Östhammar"` (no private street address, no `vatID`).
   - Attributed **Ronnie Utter** (`#person`, LinkedIn `sameAs: https://www.linkedin.com/in/fme-dev/`) as `creator`/`copyrightHolder` of `Restidsanalys` and **`GeoX Sweden AB`** (`#organization`) as commercial `publisher`/`provider`, matching `restidsanalys.se` without linking unrelated experimental projects to `GeoX Sweden AB`.
   - Added [`labs.html`](labs.html), [`labs-sv.html`](labs-sv.html) (`CollectionPage` attributed solely to `#person` Ronnie Utter) and separate [`labs-sitemap.xml`](labs-sitemap.xml) (unsubmitted), keeping main [`sitemap.xml`](sitemap.xml) commercially focused.
3. **Homepage & Sitemap Refinement + Preserved Existing Project URLs:**
   - Removed non-commercial, free public and experimental projects (`KrisGIS`, `Valatlas`, `UtterIDE`, `Mars Explorer`, `PalaeoCoast`, `Sentinel Lab`) from `index.html` / `sv.html` navigation (`Services | Products | About | Contact`), body sections, footer and homepage JSON-LD so **Restidsanalys** (`https://restidsanalys.se/`) is the sole featured commercial product at launch.
   - Aligned local [`sitemap.xml`](sitemap.xml) strictly with the company scope (`https://geox.dev/`, `https://geox.dev/sv.html`, `https://geox.dev/privacy.html`, `https://geox.dev/privacy-sv.html` with `<lastmod>2026-12-18</lastmod>` and `<xhtml:link rel="alternate" hreflang=...>`, without `<priority>`, `<changefreq>`, experimental URLs or `restidsanalys.se` URLs). [`gis-etl-workflow.html`](gis-etl-workflow.html) was omitted from the company sitemap because its live body is still a `2026-03-01` Tally waitlist page rather than current consulting content; it can be added once refreshed.
   - **Zero deletion, redirects or restrictions added:** All standalone project pages (`mars.html`, `sealevel.html`, `sealevel-sv.html`, `sentinel.html`, `sentinel-sv.html`, `gis-etl-workflow.html`, `palaeocoast.html`, `viewer/*`) remain preserved with zero `noindex` or `robots.txt` blocks added.
4. **Canonical, Hreflang & Error Fixes:**
   - Normalized `index.html` canonical to `https://geox.dev/` and added reciprocal `hreflang` (`en`, `sv`, `x-default`) across `index.html` ↔ `sv.html`, `sealevel.html` ↔ `sealevel-sv.html`, `sentinel.html` ↔ `sentinel-sv.html`, plus self+default `hreflang` on `mars.html` & `gis-etl-workflow.html`.
   - Fixed `gis-etl-workflow.html`: removed dead `theme.js`, pointed `og:image`/`twitter:image` to `https://geox.dev/assets/sentinel-preview.png` (verified existing asset), and added screen-reader-only `<h2>` before `<h3>`.
5. **Performance, Image & Hero Video Optimization:**
   - Generated WebP siblings for preview images (keeping original PNG/JPGs intact for Open Graph fallback), reducing `restidsanalys-preview.png` (`2,166.7 KB` -> `.webp` `207.6 KB`, **-90%**).
   - Updated homepage hero (`index.html`, `sv.html`) to use a crisp ultra-high-resolution still frame from the Tatacoa Desert aerial footage (`<picture>` selecting `assets/video/tatacoa-hero-1440p.webp` `1.5 MB` `2560×1440` on large desktop/4K or `tatacoa-hero-1080p.webp` `774 KB` `1920×1080` on smaller viewports, with `tatacoa-hero-1440p.jpg` fallback and `tatacoa-poster.jpg` `923 KB` for Open Graph; zero video bitrate waviness, zero unnecessary bandwidth).
   - **Source & License Attribution:** Pexels video *Desierto La Tatacoa* (`https://www.pexels.com/video/desierto-la-tatacoa-16135731/`), creator **Andres Daza** (published 2023-03-29), Pexels License (free commercial use, no attribution required). Local `2560×1440` master archived at `assets/video/masters/16135731-uhd_2560_1440_25fps.mp4` (gitignored). Previous assets (`hero-1080p.mp4`, `hero-mobile.mp4`, `hero-poster.jpg`) are retained untouched for instant rollback and for `labs.html` / `labs-sv.html`.
6. **Pre-Launch Robots & Access Control Note:**
   - Local `robots.txt` retains `Allow: /` + `Sitemap: https://geox.dev/sitemap.xml` (neither live `robots.txt` nor live `sitemap.xml` has been modified). Any future non-local staging site must use authentication (HTTP Auth / SSO / IP restriction) rather than `robots.txt` or `noindex`.

---

## 3. SEO & Performance Validation Results (Measured Locally 2026-11-28)

| Check | Before SEO Pass (Baseline) | Final State (`feature/company-rebrand`) | Status |
| :--- | :--- | :--- | :---: |
| **Title / Description (EN)** | `69` chars / `194` chars | `52` decoded (`56` raw) / `143` chars | **PASS** |
| **Title / Description (SV)** | `68` chars / `166` chars | `52` decoded (`56` raw) / `130` chars | **PASS** |
| **`sitemap.xml` validation** | `8` URLs, no `hreflang` | Valid XML, `2` company URLs (`/` & `/sv.html`), accurate `lastmod`, `xhtml:link` hreflang, zero `priority`/`changefreq` | **PASS** |
| **JSON-LD `@graph` parse** | Single `ProfessionalService` | Valid `Organization`, `Person`, `WebSite`, `WebPage`, `Service`, `SoftwareApplication` (`0` non-commercial association) | **PASS** |
| **Broken local `src`/`href`/`og:image`** | `gis-etl-workflow.html`: `theme.js`, `og_image.png` | **`0`** across all `12` HTML files | **PASS** |
| **FCP / LCP (`1440x900` Chrome)** | `224 ms` / `224 ms` (EN) | `372 ms` / `372 ms` (EN), `220 ms` / `220 ms` (SV) | **PASS** |
| **CLS (initial + full scroll)** | `0.0001` (EN) | `0.0001` (EN & SV) | **PASS** |
| **Homepage image payload** | `~7,900 KB` PNG/JPG (`miss_wh: 8/8`) | `1/1` `.webp` (`restidsanalys-preview.webp`, `207.6 KB`, `miss_wh: 0/1`), `0` broken images | **PASS** |
| **Mobile `390x844` overflow & nav** | No overflow | `mobileOk: true`, `consoleErrors: []`, `failedAssets: []` | **PASS** |

---

## 4. Remaining Items (`Mandatory Pre-Launch vs Optional Deferred`)

### Mandatory Before Merge / Launch (Tracked in [`LAUNCH-CHECKLIST.md`](LAUNCH-CHECKLIST.md))
1. **Registered office, VAT & F-tax verification:** `GeoX Sweden AB` (`559613-7322`) registration is completed and live in [`company-config.js`](company-config.js), HTML and JSON-LD, while registered office (*säte*) is tracked separately, VAT registration is **Pending**, and F-tax (*F-skatt*) is **Not yet verified** (neither VAT nor F-tax is claimed publicly).
2. **Legal / IP & certification review:** Confirm `Restidsanalys` IP rights & operating responsibility, employment contract boundaries, FME certification wording, external product URLs and Rich Results JSON-LD validation after the company registration update.

### Optional / Deferred Technical Optimizations (Non-Blocking)
1. **`sentinel.html` / `sentinel-sv.html` (15 images each) & `mars.html` (3 images):** Still lack explicit `width`/`height` attributes (out of main-page scope; straightforward future pass using `<picture>` WebP already generated in `assets/`).
2. **`hero-1080p.mp4` (`5.96 MB`) & `hero-mobile.mp4` (`2.68 MB`):** Autoplay background video accounts for ~96% of initial transfer bytes (`6,212 KB`). Preserved intact per requirement; optional future improvement is re-encoding a shorter/smaller 720p CRF loop.
3. **Locally Hosted Fonts & Zero Third-Party Company Homepage Requests:** `Inter` (`300`–`800` `.woff2`) is now hosted locally under `assets/fonts/` via `@font-face` in [`style.css`](style.css); external Google Fonts `<link>` tags were removed from `index.html`, `sv.html`, `privacy.html` and `privacy-sv.html`.
4. **Live Google Search Console, optional Cloudflare Web Analytics & external sites:** Google Search Console requires no script on the site; Cloudflare Web Analytics remains disabled until consent/GDPR requirements are verified. External `restidsanalys.se` patches and `mars.geox.dev` remain untouched.

---

## 5. Local Before / After Screenshots & Production Integrity Confirmation

- **Before SEO pass (`feature/company-rebrand` initial UI):**
  - Hero: `scratch/geox_en_hero.png`
  - Services: `scratch/geox_en_services_v2.png`, `scratch/geox_sv_services.png`
  - Products: `scratch/geox_en_products.png`
  - Contact & Footer: `scratch/geox_en_about_contact.png`, `scratch/geox_en_footer.png`
  - Mobile (`390x844`): `scratch/geox_en_mobile_hero.png`, `scratch/geox_en_mobile_nav_v2.png`
- **After SEO & WebP pass (`feature/company-rebrand`):**
  - Hero (`EN` & `SV`): `scratch/geox_after_en_hero.png`, `scratch/geox_after_sv_hero.png`
  - Products (`Restidsanalys` link + WebP): `scratch/geox_after_en_products.png`
  - Mobile (`390x844`): `scratch/geox_after_en_mobile.png`
- **Production Confirmation:** **Zero** commits pushed, **zero** merges to `main`, **zero** changes to live `geox.dev`, `sitemap.xml`, `robots.txt`, Search Console, DNS or external product websites (`restidsanalys.se`, `krisgis.se`, `valatlas.se`, `utteride.se`, `mars.geox.dev`).
