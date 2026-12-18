# GeoX Product Ecosystem, Classification & Attribution Plan

**Status:** Prepared locally for review before deployment.  
**Last updated:** 2026-12-18  
**Owner / Founder:** Ronnie Utter (`support@geox.dev`)  
**Brand / Legal Entity:** **GeoX** / **`GeoX Sweden AB`** (Org.nr: `559613-7322`, Registered office: `Östhammar, Sweden` — company registration completed; VAT pending; F-tax not yet verified)

---

## 1. Selective Publication & Launch Homepage Separation

At launch, the **GeoX** company homepage (`index.html` / `sv.html`) and navigation (`Services | Products | About | Contact`) feature **only** consulting services operated by **`GeoX Sweden AB`** and **Restidsanalys** as the single featured commercial product.

All non-commercial, free public, experimental and research projects (`KrisGIS`, `Valatlas`, `UtterIDE`, `GeoX Mars Explorer`, `PalaeoCoast`, `Sentinel Lab`) remain **excluded from the company homepage, main navigation and company JSON-LD** so they are not automatically associated with `GeoX Sweden AB`. Selected experimental projects (`GeoX Mars Explorer` and `PalaeoCoast`) are presented on dedicated independent research pages ([`labs.html`](labs.html) / [`labs-sv.html`](labs-sv.html)) attributed solely to **Ronnie Utter**, reachable via a discreet footer link (`GeoX Labs`). At the same time, **all existing standalone project pages, URLs, assets, source code, functionality and domains remain preserved intact** without deletion, disabling, redirects or deindexing. Future projects may be introduced on the company website individually when commercially ready and strategically relevant.

| Asset / Domain | Classification | Featured on Company Homepage? | Standalone Page / URL Preserved? | Ownership / Attribution Guardrail |
| :--- | :--- | :---: | :---: | :--- |
| **`geox.dev`** (`index.html`, `sv.html`) | **Commercial Consultancy** | **Yes** *(Services, Restidsanalys, About, Contact)* | **Yes** (`index, follow`) | Brand: **GeoX** · Legal entity: **`GeoX Sweden AB`** (`559613-7322`, Registered office: `Östhammar`). VAT pending & F-tax unverified (not displayed). Founded by Ronnie Utter. |
| **`geox.dev/labs.html`** (`labs-sv.html`) | **Independent Research / Labs** | **No** *(discreet footer link only)* | **Yes** (`index, follow`, separate `labs-sitemap.xml`) | Showcases only `Mars Explorer` & `PalaeoCoast` as independent experimental projects by **Ronnie Utter**; explicitly separated from `GeoX Sweden AB` commercial products/services. |
| **`restidsanalys.se`** | **Commercial Product** *(Commercial Pilot — sole featured product)* | **Yes** *(Products section & footer)* | **Yes** *(priority product link)* | Developed by **Ronnie Utter** (`creator` / `copyrightHolder`) and offered commercially by **`GeoX Sweden AB`** (`publisher` / `provider`); written IP license/assignment tracked in `LAUNCH-CHECKLIST.md`. |
| **`krisgis.se`** | **Public Application** *(Free information service)* | **No** *(excluded from company homepage)* | **Yes** *(external Vercel deployment intact)* | Privately developed free public service by **Ronnie Utter** (`kontakt.krisgis@protonmail.com`). Not associated with `GeoX Sweden AB`. |
| **`valatlas.se`** | **Public Application** *(Free election/budget atlas)* | **No** *(excluded from company homepage)* | **Yes** *(external Vercel deployment intact)* | Privately developed free public information service; independent Vercel runtime intact. Not automatically associated with `GeoX Sweden AB`. |
| **`mars.geox.dev`** (`mars.html`) | **Experimental / Research** | **No** *(excluded from company homepage)* | **Yes** *(existing indexed `mars.html` & Cloudflare app intact)* | Experimental 3D WebGL planetary lab by Ronnie Utter; not linked from `GeoX Sweden AB` homepage navigation/footer. |
| **PalaeoCoast** (`sealevel.html`, `sealevel-sv.html`) | **Research / Experimental** | **No** *(excluded from company homepage & sitemap)* | **Yes** *(existing standalone URLs & `viewer/sealevel/` intact; no `noindex` added)* | Experimental postglacial research sandbox; preserved at existing URLs without company homepage association. |
| **Sentinel Lab** (`sentinel.html`, `sentinel-sv.html`) | **Research / Experimental** | **No** *(excluded from company homepage & sitemap)* | **Yes** *(existing standalone URLs & `viewer/sentinel/` intact; no `noindex` added)* | Experimental Copernicus Sentinel-2 workbench; preserved at existing URLs without company homepage association. |
| **`utteride.se`** | **Experimental** *(In Development)* | **No** *(excluded from company homepage)* | **Yes** *(external site intact)* | Experimental developer tool (`admin@utteride.com`); excluded from `GeoX Sweden AB` homepage. |
| **Unpublished internal R&D / commercial modules** | **Private Development** | **No** *(strictly private)* | **N/A** *(excluded from web & sitemaps)* | Unpublished prototypes, private repos, internal APIs and drafts remain private. |

---

## 2. Priority Product Connection: `GeoX` (`geox.dev`) ↔ `Restidsanalys.se`

### Implemented Locally on `geox.dev` (`feature/company-rebrand`)
- Visible `#products` section dedicating prominent placement to **Restidsanalys** with crawlable HTML link `<a href="https://restidsanalys.se/">` identifying **Ronnie Utter** as the original developer.
- Structured data (`SoftwareApplication` with `@id: https://restidsanalys.se/#software`) linked via `creator -> https://geox.dev/#person` (**Ronnie Utter**), intentionally avoiding `sameAs` across unrelated entities and avoiding premature corporate copyright/operator assertions prior to formal IP & operating responsibility confirmation.

### Prepared Implementation Plan / Separate Patch for `Restidsanalys.se` (NOT applied)
Once legal IP rights and operating responsibility (`Ronnie Utter` vs `GeoX Sweden AB`) are confirmed, and registered office / tax readiness is verified:
1. Update the visible footer / legal attribution on `Restidsanalys.se` using the confirmed legal entity:
   - `"Restidsanalys — Utvecklad av Ronnie Utter i samarbete med GeoX Sweden AB"` (or *"Tillhandahållen av GeoX Sweden AB"* once IP license/assignment and operating responsibility are confirmed).
   - Add crawlable HTML link back to `https://geox.dev/` (`<a href="https://geox.dev/">GeoX</a>`).
2. Add Schema.org `SoftwareApplication` JSON-LD on `restidsanalys.se` pointing `creator` (`@id: https://geox.dev/#person`) and, once legally confirmed, `publisher`/`provider` (`@id: https://geox.dev/#organization`).
3. Ensure `restidsanalys.se/sitemap.xml` and `disclaimers.html` match `GeoX Sweden AB` and `559613-7322` consistently (replacing any outdated entity strings), without unverified VAT or F-tax claims until approved.

---

## 3. Reusable Minimal Footer Concept for Product Websites

**Confirmed corporate details:**
- **Brand:** `GeoX`
- **Company:** `GeoX Sweden AB` *(registration completed)*
- **Organization number:** `559613-7322` *(registration completed)*
- **Registered office:** `Östhammar` *(verified)*
- **VAT / F-tax:** *Pending / Not yet verified — do not display until officially approved*

### Variant A — Commercial Product Footer (e.g. `restidsanalys.se`, prepared separately pending IP & operating responsibility)
```html
<!-- Prepared Patch (Do not deploy until IP rights & operating responsibility confirmed) -->
<footer class="site-legal-footer">
  <p>
    <strong>Restidsanalys</strong> — Utvecklad av Ronnie Utter ·
    <a href="https://geox.dev/sv.html">GeoX Sweden AB</a>
    (Org.nr: 559613-7322, Säte: Östhammar)
  </p>
  <p>
    Support: <a href="mailto:support@restidsanalys.se">support@restidsanalys.se</a> ·
    <a href="/integritet">Integritet &amp; Villkor</a>
  </p>
</footer>
```

### Variant B — Independent Free Public Service Footer (`krisgis.se`, `valatlas.se`)
Preserves each site's existing brand, domain, free public identity and product-specific contact address (`kontakt.krisgis@protonmail.com` on KrisGIS; `support@geox.dev` on Valatlas), while offering optional clean attribution without transferring private free services into unverified corporate ownership claims:

```html
<!-- Prepared Patch for independent public services (preserves existing brand & privacy pages) -->
<footer class="product-attribution-footer">
  <p>
    <strong>[Produkt­namn]</strong> är en oberoende och kostnadsfri publik informationstjänst utvecklad av Ronnie Utter ·
    Del av <a href="https://geox.dev/sv.html">GeoX-ekosystemet</a>
  </p>
  <p>
    Kontakt: <a href="mailto:[PRODUCT_SUPPORT_EMAIL]">[PRODUCT_SUPPORT_EMAIL]</a> ·
    <a href="/integritet">Integritet &amp; Datakällor</a>
  </p>
</footer>
```

### Target Product Matrix (Per-Site Adaptation)
| Site | Keep Product Brand & Color | Product Support Email | Legal / Privacy Link | Company Attribution |
| :--- | :--- | :--- | :--- | :--- |
| **`restidsanalys.se`** | Restidsanalys | `support@restidsanalys.se` | `disclaimers.html` / `/integritet` | Use `GeoX Sweden AB` (`559613-7322`) + verified registered office **after** IP agreement & operating responsibility verification. |
| **`krisgis.se`** | KrisGIS | `kontakt.krisgis@protonmail.com` | `/om`, `/kallor`, `/faq` | Keep as independent free initiative developed by **Ronnie Utter** with link to `geox.dev`. |
| **`valatlas.se`** | Valatlas | `support@geox.dev` | `/om`, `/integritet`, `/kontakt` | Already links `geox.dev`; retain free public status and keep separated from B2B consulting. |
| **`utteride.se`** | UtterIDE | `admin@utteride.com` | Existing privacy/terms | Keep product-specific terms; optional link to `geox.dev` only if intended post-launch. |

---

## 4. Verification Requirements Before Legal Ownership Claims
1. Verify official registered office (*säte*) separately and confirm VAT (pending) and F-tax (not yet verified) registration statuses before adding tax/invoicing notices.
2. Confirm employment contract boundaries and execute formal IP license/assignment and operating-responsibility agreements between Ronnie Utter and `GeoX Sweden AB` for commercial software (`Restidsanalys`), while documenting which free/research assets remain privately held.
3. Only then add the verified registered office to `company-config.js` (if needed publicly) and apply the separately prepared patch to `restidsanalys.se` or other approved sites.
