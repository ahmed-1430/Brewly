# Brewly

Five-page Next.js café frontend with strict TypeScript, Tailwind, Motion, GSAP, Lucide, the official logo and six local licensed photographs.

## Run

Use Node.js 22.18 or newer.

```sh
npm install
npm run dev
```

Open http://localhost:3000. Reuse the existing dev server if it is running.

```sh
npm run typecheck
npm run lint
npm test
npm run build
npm start
```

Production builds use Webpack because Turbopack's CSS worker failed in this managed Windows environment. Production output uses .next-production; development uses .next.

## Verification

Type checking, lint and 21 isolated contact tests pass. Browser checks covered five routes at 375/430/768/1024/1440/1920px without detected heading/document overflow. Desktop/mobile visual review, filtering, mobile navigation, gallery controls and the unconfigured form were exercised.

One earlier full production build passed. Repeat final-source builds compile and pass TypeScript but intermittently fail during prerendering with Windows EPERM on generated segment directories. Fresh output and serial workers did not resolve it; the worker setting was reverted. Final build acceptance remains pending in the user's terminal or CI. No Lighthouse or axe scores are claimed. See docs/QA.md.

## Assets

Original logo: public/brand/brewly-logo.jpg. Original bytes and mark proportions are preserved; CSS crops only empty background margins. Photographs: public/images. Credits and source URLs: docs/ASSETS.md. Images illustrate a mood, not verified Brewly premises/products. The homepage uses a photographic carousel and four-chapter scroll narrative. Menu recipes are labelled examples without invented prices or dietary claims. System fonts avoid external font requests.

## Configuration

Copy .env.example to .env.local. Set NEXT_PUBLIC_SITE_URL to the confirmed domain; absent configuration omits canonical URLs and sitemap entries.

Delivery requires RESEND_API_KEY, CONTACT_FROM (verified sender) and CONTACT_TO, then a restart. Test staging delivery before enabling it publicly. Without credentials the form explicitly states that messages cannot be sent.

The API validates fields/content type, bounds streamed bodies to 16KB, rejects cross-origin requests, checks a honeypot and times out provider requests. Add durable deployment-level rate limiting and bot protection before public sending. Messages and secrets are not logged.

Owner confirmation is needed for business details, menu, allergens and sourcing. Git writes remain blocked; the user instructed us to continue without commits. No remote or push was added.

## Creative recovery

All five pages have been recomposed with editorial typography, photographic layouts and mounted GSAP/Motion sequences. The recovery browser matrix covers 1440/768/390px; earlier wider checks describe the previous design. Latest production build failed Windows EPERM creating .next-production/server/app/about. See docs/CODEX_STATE.md for current acceptance limits. No custom font download succeeded; installed serif fallbacks are intentional.

