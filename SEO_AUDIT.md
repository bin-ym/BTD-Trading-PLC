# BTD Trading PLC — SEO Audit & Setup Report

_Last reviewed: 3 December 2026_

This document records the SEO state of the BTD Trading PLC website, the
improvements applied in this pass, the setup still required from the business
owner, and the recommended next steps.

---

## 1. Executive Summary

The site already had a strong SEO foundation: canonical URLs, bilingual
keywords, per-page metadata, JSON-LD structured data, a sitemap, and robots.txt.
This pass tightened the BTD branding, added a web app manifest, added geo meta
tags, enriched the LocalBusiness schema, fixed a hardcoded domain in
`robots.ts`, and added optional Google Analytics 4 support.

Search engines can now clearly associate the site with:

- **BTD Trading PLC** and **ቢቲዲ ትሬዲንግ**
- **Professional cleaning & facility support services**
- **Addis Ababa, Megenagna / Amecha, Ethiopia**
- Coordinates `9°00'53.5"N 38°48'26.9"E` (9.0148611, 38.8074722)
- Services, staff size, languages, currency, contact details, and opening hours

---

## 2. What Was Added or Improved in This Pass

### Metadata & branding

- Homepage and open-graph descriptions now start with the full BTD name and
  include the Amharic brand (ቢቲዲ ትሬዲንግ).
- Added more BTD-specific keywords: `BTD Cleaning Services`,
  `BTD Trading Addis Ababa`, `BTD Trading PLC Ethiopia`, `ቢቲዲ ጽዳት አገልግሎት`.
- Added geo meta tags (`geo.region`, `geo.placename`, `geo.position`, `ICBM`).
- Added Apple web app metadata (`appleWebApp`) for home-screen installs.
- Added a dynamic `viewport` export with light/dark `theme-color`.
- Added `app/manifest.ts` with the BTD name, short name, icons, theme color,
  categories, and standalone display mode.
- Updated the Twitter card description with the 40+ staff and shift-leader
  differentiators.

### Structured data (JSON-LD)

`LocalBusiness` / `CleaningService` now also includes:

- `slogan`
- `contactPoint` with phone, contact type, area served, and languages
- `numberOfEmployees` (minimum 40)
- `knowsLanguage: ["en", "am"]`
- `currenciesAccepted: "ETB"`
- `areaServed` for both **Addis Ababa** (City) and **Ethiopia** (Country)
- Full postal address including region (`Addis Ababa`) and postal code (`1000`)

`WebSite` now includes a description and `inLanguage: ["en", "am"]`.
`Service` schema pages now declare both the city and country as areas served.

### Crawling & analytics

- Fixed `app/robots.ts` to import `SITE_URL` instead of duplicating the domain.
- Added `components/analytics/GoogleTagManager.tsx`, which loads the
  `GTM-NJZJ38QV` container with its `noscript` fallback.
- Moved Bing Webmaster verification to `public/BingSiteAuth.xml`, served at
  `/BingSiteAuth.xml`.
- Google Search Console ownership is already verified, so no meta verification
  tag is required.
- Documented the GTM override in `.env.example`.

---

## 3. Current SEO Inventory

| Area | Status |
| --- | --- |
| `metadataBase` | ✅ `https://www.btdtradingplc.com` |
| Title template | ✅ `%s \| BTD Trading PLC` |
| Canonical URLs | ✅ Per page via `canonicalUrl()` |
| Meta descriptions | ✅ Unique per page |
| Keywords | ✅ English + Amharic, BTD-branded |
| Open Graph | ✅ Title, description, locale (`en_US` + `am_ET`), images |
| Twitter cards | ✅ `summary_large_image` |
| `robots.txt` | ✅ Allows all, references sitemap |
| `sitemap.xml` | ✅ 11 URLs |
| `manifest.webmanifest` | ✅ BTD name, icons, theme |
| JSON-LD `LocalBusiness` | ✅ Homepage |
| JSON-LD `WebSite` | ✅ Homepage |
| JSON-LD `Service` | ✅ Each service detail page |
| JSON-LD `BreadcrumbList` | ✅ About, Services, Gallery, Contact, legal, service pages |
| Google Search Console | ✅ Ownership already verified |
| Bing Webmaster verification | ✅ `public/BingSiteAuth.xml` |
| Google Tag Manager | ✅ `GTM-NJZJ38QV` |

### Pages covered by metadata

- `/` — BTD Trading PLC | Professional Cleaning Services in Addis Ababa
- `/about`
- `/services`
- `/services/office-cleaning`
- `/services/building-cleaning`
- `/services/commercial-cleaning`
- `/services/hospital-cleaning`
- `/gallery`
- `/contact`
- `/privacy`
- `/terms`

---

## 4. Verification & Analytics Setup

### Google Search Console

The domain is already verified as an owner, so no meta verification tag is
needed. Confirm that `https://www.btdtradingplc.com/sitemap.xml` is submitted.

### Bing Webmaster Tools

Verification is file-based:

- `public/BingSiteAuth.xml` is served at
  `https://www.btdtradingplc.com/BingSiteAuth.xml`.
- Keep this file in `public/` so Bing can re-check ownership.

### Google Tag Manager

The site loads container `GTM-NJZJ38QV` from
`components/analytics/GoogleTagManager.tsx`.

To use a different container, set:

```bash
NEXT_PUBLIC_GTM_ID=GTM-XXXXXXXX
```

Configure GA4 and other tags inside the GTM container. Do not also add a
separate GA4 tag on the site, or page views may be counted twice.

### Google Business Profile

Claim or confirm the BTD Trading PLC listing and keep the name, address,
phone, hours, and service categories consistent with the website.

---

## 5. Verification Checklist

Run these after deploying:

```bash
# Type check, lint, and production build
pnpm exec tsc --noEmit
pnpm lint
pnpm build

# Confirm robots, sitemap, manifest, and Bing verification
# https://www.btdtradingplc.com/robots.txt
# https://www.btdtradingplc.com/sitemap.xml
# https://www.btdtradingplc.com/manifest.webmanifest
# https://www.btdtradingplc.com/BingSiteAuth.xml
```

External validators:

- Google Rich Results Test — <https://search.google.com/test/rich-results>
- Schema Markup Validator — <https://validator.schema.org/>
- Facebook Sharing Debugger — <https://developers.facebook.com/tools/debug/>
- LinkedIn Post Inspector — <https://www.linkedin.com/post-inspector/>
- PageSpeed Insights — <https://pagespeed.web.dev/>

---

## 6. Recommended Next Steps

### High priority

1. **Add real social profiles.** The footer social links are still `#`
   placeholders. Once BTD has Facebook, Instagram, LinkedIn, or TikTok pages,
   add them to the footer and to the LocalBusiness schema as `sameAs`.
2. **Confirm opening hours.** The website schema currently states
   Monday–Saturday, 08:00–18:00. The Google Maps listing shows different hours.
   Align both sources so search engines do not see conflicting data.
3. **Create a dedicated OG image.** Current social images are 1280×960 (4:3).
   A dedicated 1200×630 image with the BTD logo and service line would render
   better on Twitter, LinkedIn, and Facebook.
4. **Protect public business documents.** Files in `public/` are publicly
   reachable and crawlable, including `public/BTD english BID DOCUMENT (2).docx`
   and `public/Company Profile.md`. Move sensitive documents to private storage
   or block them in `robots.ts`.

### Medium priority

5. **Add review schema only when real reviews exist.** Do not add
   `aggregateRating` or `review` until there are genuine, verifiable customer
   reviews; fabricated ratings can trigger manual penalties.
6. **Consider bilingual URLs.** Language is currently toggled client-side at the
   same URL, so there are no separate Amharic URLs for search engines. If
   Amharic search traffic matters, consider `/am` routes with `hreflang`.
7. **Add an FAQ section with `FAQPage` schema.** Common questions about pricing,
   contracts, staffing, and service areas are strong long-tail SEO targets.
8. **Publish service-area and project content.** Short pages for areas such as
   Megenagna, Amecha, Bole, Kazanchis, or specific client types can capture
   local intent.
9. **Add `lastModified` dates to the sitemap** once content updates are
   tracked, so crawlers can prioritise changed pages.

### Low priority

10. **Add image sitemap entries** for the gallery and work photos.
11. **Monitor Core Web Vitals** in Search Console after launch.
12. **Add internal links** from service pages back to related services and the
    contact page to strengthen topical relevance.

---

## 7. Known Limitations

- There is no blog or editorial content yet, which limits long-tail keyword
  coverage.
- No verified customer reviews are available, so review schema is intentionally
  omitted.
- Social profile URLs are not yet available, so `sameAs` is intentionally
  omitted.
- The Amharic language version is client-side only; search engines index the
  English HTML by default.
