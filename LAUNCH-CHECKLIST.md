# Pre-Launch Checklist — GeoX (`geox.dev` / `GeoX Sweden AB`)

**Branch:** `feature/company-rebrand` (local only)  
**Last updated:** 2026-12-18  
**Legal Entity:** `GeoX Sweden AB` (Org.nr: `559613-7322`)  
**Brand Name:** `GeoX` (logo remains `GeoX`, without adding "Sweden")  
**Status Summary:** Bolagsverket company registration is **Completed**. VAT registration is **Pending**, F-tax (*F-skatt*) is **Not yet verified**, and registered office (*säte*) is tracked separately for verification. Neither VAT nor F-tax claims are displayed on public pages.  
**CRITICAL:** Do **not** merge to `main`, push to GitHub or publish while any **Mandatory Launch Blocker** in Sections 1–3 remains open.

---

## 1. Corporate, Tax & Legal Prerequisites

### Completed
- [x] **Bolagsverket company registration completed:** Verified legal entity **`GeoX Sweden AB`**, organization number **`559613-7322`** and company address **`Villavägen 54, 747 30 Alunda`** updated across [`company-config.js`](company-config.js), HTML static fallbacks, footer, SEO metadata, Open Graph and JSON-LD in [`index.html`](index.html) and [`sv.html`](sv.html).
- [x] **Placeholder warnings removed:** `pendingVerification: false` set in [`company-config.js`](company-config.js) and preliminary warning banners removed from [`index.html`](index.html) and [`sv.html`](sv.html).
- [x] **No unverified tax claims:** Confirmed zero unverified VAT, `vatID`, or F-tax (*F-skatt*) statements appear anywhere in HTML, footer or JSON-LD.

### Mandatory Launch Blockers (Must Resolve Before Going Live)
- [ ] **Registered office (*säte*) verification:** Verify the official registered office separately with Bolagsverket/articles of association and decide whether to add it to the legal footer and [`company-config.js`](company-config.js) before commercial launch.
- [ ] **VAT & F-tax (*F-skatt*) registration status:** VAT registration is **Pending** and F-tax (*F-skatt*) is **Not yet verified**. Confirm invoicing/tax readiness before accepting commercial B2B assignments, and only add VAT/F-tax statements after official Skatteverket approval.
- [ ] **Legal & employment contract review:** Confirm with legal counsel that the consulting offerings (`FME Form`, `FME Flow`, `ArcGIS Enterprise`, `QGIS`, training), company branding (`GeoX` / `GeoX Sweden AB`) and `Restidsanalys` presentation comply with all existing contractual obligations.
- [ ] **FME Certification wording verified:** Verify current active certification titles (especially **FME Certified Trainer** partner affiliation rules) in Safe Software's official directory under the new company setup.
- [ ] **Corporate / IP chain-of-title & operating responsibility (`Restidsanalys`):** Confirm IP rights and operating responsibility (`Ronnie Utter` vs `GeoX Sweden AB` license/assignment) before updating `restidsanalys.se` attribution, and keep excluded non-commercial/free/experimental projects (`KrisGIS`, `Valatlas`, `UtterIDE`, `Mars Explorer`, `PalaeoCoast`, `Sentinel Lab`) separated from `GeoX Sweden AB`.
- [ ] **Standalone pages preserved:** Confirm `mars.html`, `sealevel.html`, `sealevel-sv.html`, `sentinel.html`, `sentinel-sv.html`, `gis-etl-workflow.html` and `viewer/*` assets remain intact at existing indexed URLs even though removed from the company homepage and navigation.
- [x] **Privacy pages & zero tracking:** Created concise English ([`privacy.html`](privacy.html)) and Swedish ([`privacy-sv.html`](privacy-sv.html)) privacy pages linked in the footer, locally hosted `Inter` WOFF2 fonts (`assets/fonts/`) to eliminate third-party font requests, and verified zero tracking cookies, `localStorage`, `sessionStorage`, or analytics scripts on `geox.dev` company pages.

---

## 2. Identity, Assets & Contact Verification
- [ ] **Mandatory — Verify external product links:** Confirm `https://restidsanalys.se/`, `https://krisgis.se`, `https://www.valatlas.se`, `https://utteride.se` and `https://mars.geox.dev` return `HTTP 200` and match desired messaging before launch.
- [ ] **Mandatory — Domain email continuity:** Confirm `support@geox.dev` (Loopia) is actively monitored and ready for client inquiries (SPF/DKIM/DMARC verified).
- [ ] **Optional — Cloudflare Web Analytics (post-review):** Evaluate enabling Cloudflare Web Analytics only after verifying consent, PTS/GDPR requirements, and privacy policy updates (Google Search Console works without any site script or cookie banner).
- [ ] **Optional — Founder portrait:** Replace the clean `RU` monogram in `.founder-card` with an approved portrait photo under `assets/` (e.g. `founder-ronnie.webp` + `width`/`height` attributes) if desired.

---

## 3. Staging & Pre-Release Security Controls (Mandatory)
- [ ] **No unauthenticated public staging:** Any future non-local staging environment **must** be protected with HTTP Basic Auth, SSO or IP/VPN allowlisting — **never** rely on `robots.txt` or `noindex` as access control.
- [ ] **Private code remains private:** Confirm `GeoXUmbrellaPages` contains zero private repository URLs, unpublished commercial engine details, credentials, customer names or internal API endpoints before merging.
- [ ] **Verify `CNAME`:** Ensure [`CNAME`](CNAME) still contains exactly `geox.dev`.

---

## 4. Technical SEO & Performance Sign-Off Before Merge

### Mandatory Pre-Launch Checks
- [ ] Check live local rendering of `index.html`, `sv.html`, `mars.html`, `sealevel.html`, `sealevel-sv.html`, `sentinel.html`, `sentinel-sv.html` and `gis-etl-workflow.html` in desktop & mobile browsers.
- [ ] Validate updated JSON-LD structured data (`Organization` `name: "GeoX"`, `legalName: "GeoX Sweden AB"`, `identifier: "559613-7322"`) in Google Rich Results Test / Schema.org validator.
- [ ] Confirm `robots.txt` allows crawling of all public pages (`Allow: /`) without restricting existing project pages, and `sitemap.xml` lists only approved company canonical URLs (`https://geox.dev/`, `https://geox.dev/sv.html`, `https://geox.dev/privacy.html`, `https://geox.dev/privacy-sv.html`).

### Optional / Post-Launch Improvements (Non-Blocking)
- [ ] Run Lighthouse (Mobile & Desktop) on the production candidate and consider re-encoding `hero-1080p.mp4` (`5.96 MB`) / `hero-mobile.mp4` (`2.68 MB`) if tighter initial transfer weight is desired.
- [ ] Add explicit `width`/`height` and `<picture>` WebP attributes on `sentinel.html`, `sentinel-sv.html` and `mars.html` images.
- [ ] Refresh `gis-etl-workflow.html` content from the `2026-03-01` Tally waitlist before adding it to `sitemap.xml`.

---

## 5. Post-Launch Operations (Only After Explicit Owner Approval to Publish)
- [ ] Merge `feature/company-rebrand` -> `main` and `git push origin main`.
- [ ] Verify `https://geox.dev/` and `https://geox.dev/sv.html` deploy cleanly on GitHub Pages (`200 OK`, valid TLS).
- [ ] Submit updated `https://geox.dev/sitemap.xml` in Google Search Console and inspect `/` and `/sv.html` URLs (Request Indexing).
- [ ] Apply the separately prepared attribution footer patch for `restidsanalys.se` (from [`PRODUCT-ECOSYSTEM.md`](PRODUCT-ECOSYSTEM.md)) **only** after IP rights and operating responsibility are confirmed.
