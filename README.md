# Moist Corp website

Apparel manufacturing website built with Next.js App Router, React and TypeScript.

## Development

```sh
npm ci
npm run dev
```

Open http://localhost:3000. Pages live in `src/app`, shared components in `src/components`, and facility identities in `src/lib/facilities.ts`.

## Checks

```sh
npm run lint
npx tsc --noEmit --noUnusedLocals --noUnusedParameters
npm run build
```

If a restricted environment prevents Turbopack from opening worker ports, use `npm run build -- --webpack` for production-build verification.

## Styling and assets

The site uses plain global CSS in `src/app/globals.css`, with no Tailwind or custom PostCSS setup. Inter and IBM Plex Mono are self-hosted through `next/font/local`; font licenses are stored alongside the WOFF2 files. See [BRAND-SYSTEM.md](BRAND-SYSTEM.md) for identity rules and content attribution.

## Contact form configuration

The contact form posts to `/api/contact` and sends inquiries through Resend. Set these
server-only environment variables in local development and on the deployment platform:

```env
RESEND_API_KEY=
CONTACT_EMAIL_TO=info@moistcorp.com
CONTACT_EMAIL_FROM=
```

`CONTACT_EMAIL_FROM` must use a sender address from a domain verified with Resend. The
endpoint also applies a five-submission-per-IP, 15-minute in-memory limit and a honeypot.
The in-memory limit is intentionally lightweight for this site; if the deployment grows
to multiple high-volume instances, replace it with a shared rate-limit store.

## Search and referral reporting

Set optional server build variables `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` to the content values issued to the domain owner when using HTML tag verification. Rebuild and confirm ownership in the corresponding webmaster console. The public sitemap is `https://moistcorp.com/sitemap.xml` and the Journal feed is `https://moistcorp.com/feed.xml`.

Run `node scripts/check-search.mjs http://localhost:3000` against a running production build to check canonicals, metadata, internal reachability, RSS entries and structured data. Pass `https://moistcorp.com` to check the deployment from the repository root.

The application emits `site-metric` lines to server logs. Run `node scripts/search-report.mjs < app.log` with a plain-text export of application messages. The report counts page views by route and broad referral source, successful email handoffs by entry page, and 75th-percentile LCP and INP in milliseconds and CLS as a unitless score. Use the hosting provider's retention window when comparing periods.

Attribution follows a single loaded document through client-side navigation. Refreshes and new tabs can start a new visit. Referrers can be missing or inaccurate, and client events can be blocked or spoofed. These counts do not identify unique people or confirm email delivery. The app sets no analytics cookies and stores no visitor identifiers.
