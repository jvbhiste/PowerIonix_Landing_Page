---
name: Multi-page SEO architecture
description: How the battery-company SPA was extended to a multi-page SEO-optimized site without redesigning the visual appearance.
---

## What was built
- `src/components/site-layout.tsx` — shared SiteHeader, SiteFooter, Logo, scrollToId, PageLayout. Nav uses `<a href>` links (not scrollToId) so they work on all pages.
- `src/hooks/use-seo.ts` — useSeo hook: updates document.title + meta tags per route, resets on unmount.
- `src/data/articles.ts` — shared Article type + articles array (used by App.tsx Insights section AND InsightsPage).
- 6 new page files under `src/pages/`: `about.tsx`, `lifepo4-batteries.tsx`, `products.tsx`, `applications-page.tsx`, `insights-page.tsx`, `contact-page.tsx`.
- `src/pages/not-found.tsx` — branded 404 with nav links.
- `public/sitemap.xml` — static, lists all 7 routes.
- `public/robots.txt` — references sitemap URL.
- `index.html` — rich title/description, canonical, OG meta, Twitter meta, JSON-LD (Organization + WebSite + LocalBusiness), html lang="en-IN", smooth scroll CSS.

## Routing
Wouter Switch in App.tsx has 12 routes. All new pages use PageLayout from site-layout.tsx.
Individual application pages live under src/pages/applications/ (5 files).
sitemap.xml lists all 12 URLs including the 5 /applications/* sub-pages.

## Key decision: <a href> vs wouter Link
Nav uses plain `<a href>` tags for all links (both page links and hash links). Hash links like `/#technology` work naturally in-page. Page links cause a full re-render via SPA rewrite, which is fine for a static marketing site.

**Why:** Avoids wouter Link interfering with hash scrolling; simpler; no client-side navigation edge cases.

## JSON-LD on sub-pages
Each new page has its own BreadcrumbList JSON-LD. LiFePO4 page and InsightsPage also have FAQPage JSON-LD.

## Social sharing metadata
Application-page social tags must be present in the initial HTML response, not only updated by the browser-side SEO hook.

**Why:** Social crawlers typically do not run the SPA's JavaScript, so client-side `useEffect` changes leave them with the generic homepage preview.

**How to apply:** Generate an HTML document per application route during the Vite build and route the canonical production URLs to those documents. Keep the card metadata in a standalone, dependency-free data module so both the client and build-time metadata generator use the same source.
