# Sevens Solutions Website — Deployment, Indexing & Monitoring Guide

## 1. Environment Variables
Configure the following environment variables in your hosting provider (e.g. Vercel, Cloudflare, or Node server) before production deployment:

- `NEXT_PUBLIC_SITE_URL` — Canonical production URL (e.g. `https://sevenssolutions.com`, no trailing slash).
- `NEXT_PUBLIC_GA4_ID` — Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`).
- `NEXT_PUBLIC_GOOGLE_ADS_ID` — Google Ads Tag ID (`AW-XXXXXXXXXX`).
- `NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL` — Conversion label for lead form submissions.
- `NEXT_PUBLIC_META_PIXEL_ID` — Meta Pixel ID (optional, consent-gated).
- `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` — Google Search Console HTML tag verification token.
- `HUBSPOT_ACCESS_TOKEN` — HubSpot Private App access token (`pat-...`) used by `/api/contact` to create or update Contacts via the HubSpot CRM v3 API. Grant `crm.objects.contacts.read` and `crm.objects.contacts.write` scopes. Never expose this with `NEXT_PUBLIC_`.
- `HUBSPOT_PROP_SERVICE`, `HUBSPOT_PROP_BUDGET`, `HUBSPOT_PROP_TIMELINE`, `HUBSPOT_PROP_SOURCE` — *(Optional)* Custom HubSpot Contact property internal names if you want dedicated CRM columns in addition to the formatted `message` summary.
- `CONTACT_WEBHOOK_URL` — *(Optional)* Secondary server-side webhook endpoint (e.g. email relay, Slack, or n8n) to receive validated `/api/contact` submissions alongside HubSpot. Never expose this with `NEXT_PUBLIC_`.

## 2. Search Engine Indexing Checklist
1. Verify `/sitemap.xml` returns all static pages, industry pages, portfolio case studies, and insights articles.
2. Verify `/robots.txt` allows `/` and disallows `/api/`, and references the production sitemap URL.
3. Add the property in **Google Search Console** using `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` (or DNS TXT record) and submit `https://<domain>/sitemap.xml`.
4. Test key URLs with Google Rich Results Test to validate `Organization`, `WebSite`, `Service`, `BreadcrumbList`, `FAQPage`, and `Article` JSON-LD schemas.

## 3. Analytics & Conversion Verification
- Analytics scripts (`gtag.js` and `fbevents.js`) are consent-gated via `CookieConsent`.
- Verify the following events in GA4 DebugView after accepting analytics consent:
  - `generate_lead` (fired on successful `/contact` form submission)
  - `whatsapp_click` (fired on WhatsApp CTA clicks)
  - `phone_click` (fired on footer phone clicks)
  - `consultation_cta_click` (fired on primary consultation CTAs)

## 4. Post-Deployment Performance & Accessibility Monitoring
- Run **Google PageSpeed Insights** on `/`, `/website-development`, `/ecommerce-development`, and `/contact` after deployment to validate Core Web Vitals (LCP, INP, CLS).
- Monitor **Google Search Console** weekly for crawl errors, indexing coverage, and core search queries.
- Review **WCAG 2.2 AA** keyboard navigation and colour contrast whenever adding new sections or media.
