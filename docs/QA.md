# Verification record

## Passed

- npm run typecheck: full dependency-aware TypeScript check.
- npm run lint: no errors/warnings after PostCSS correction and generated-output exclusion.
- npm test: 21/21 isolated validator/JSON-reader cases covering trimming, field types, email edge cases, subjects, honeypot, content types, malformed JSON/UTF-8 and byte limits.
- Browser matrix: five routes at 375/430/768/1024/1440/1920px; one H1 each; no detected document/heading overflow.
- Desktop/mobile visual review; original logo and local images inspected.
- Mobile menu opens; Escape closes and restores focus.
- Iced filtering returns Iced Oat Latte and Cold Brew.
- Gallery next/Escape/focus restoration exercised. Images remount by source with loading/error feedback.
- Unconfigured contact form explicitly reports that the message has not been sent.
- JSON parsed; Sharp checked image sizes; supporting-text contrast ratios calculated and corrected.

## Build limitation

One complete Webpack production build passed earlier. Repeat final-source builds compile and pass TypeScript, then intermittently fail with EPERM while creating generated .segments directories. Failures moved between routes. Fresh output and one-worker prerendering did not resolve it; ineffective worker settings were reverted. Turbopack also failed to start its CSS worker, so builds use Webpack. Final build acceptance remains pending in the user's terminal or CI.

## Unverified and launch setup

- Lighthouse/axe/Core Web Vitals scores were not measured.
- Reduced-motion branches exist in CSS/Motion/GSAP; forced reduced-motion, JS-disabled navigation and physical touch-device tests remain pending. Browser tooling lacks media emulation.
- Shell HTTP/API smoke tests were blocked by EACCES on loopback. Browser-safe contact state and pure request parsing were tested; live provider delivery was not.
- Configure real domain, delivery sender/recipient/provider, durable rate limiting and bot protection before public use.
- Confirm business details, menu, allergens and social links.
- Git writes remain blocked: zero commits, no remote/push. User instructed us to skip the Git blocker.

## Creative recovery verification

The replacement design was checked on all five routes at actual viewport widths 1440, 768 and 390px: one H1 per route, no detected document or heading overflow. Homepage hero, mobile/tablet natural ritual chapters, desktop pin, product carousel and atmospheric scenes were visually inspected. Menu pastry filtering, six-image gallery, close control, client navigation cleanup and mobile Escape/focus restoration were exercised.

Desktop chapter crossfades could freeze overlapping text while scrubbing; atomic visibility changes now keep a single chapter readable. Explicit GSAP matchMedia/context cleanup leaves zero pin spacers on About after leaving Home. The art-directed pour crop initially escaped its lightbox; overflow containment and close-button stacking corrected it.

Typecheck and lint passed; 21 isolated contact tests passed. Latest production build failed Windows EPERM creating .next-production/server/app/about. Earlier successful builds do not certify the recovery source. Browser logs retain historical CSS parse errors from a corrected edit; no claim of a clean historical log is made. Reduced-motion behavior is implemented and source-reviewed, but forced media emulation was unavailable. No physical-touch, no-JS, Lighthouse, axe or live-delivery acceptance is claimed.

Menu product-photo correction: ten unique local Pexels images decode successfully; names, text, alt text and image paths share one item record. Browser reviewed tart/cold-brew image matches, Iced filtering and loaded mobile Iced Latte at 390px with no overflow. Typecheck/lint passed. Previous editorial mood-image behavior is superseded.