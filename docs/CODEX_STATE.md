# Brewly implementation status

Phase: Creative recovery implemented; final production build acceptance blocked by Windows filesystem permissions.

Completed: Rebuilt cinematic homepage with GSAP opening choreography, masked typography, four desktop pinned ritual chapters, natural mobile/reduced-motion layouts, photographic Motion carousel, parallax atmosphere and closing invitation. Redesigned Menu as a photographic index, Gallery as a six-frame exhibition, About as an editorial story and Contact as correspondence. Added route entry motion with cleanup, readable ritual transcript and six local licensed photographs. Preserved original logo, accessible navigation, filtering, lightbox and honest contact API.

Verified: Typecheck and lint passed; 21/21 contact tests passed. Recovery browser matrix covered all five routes at 1440/768/390 with one H1 and no detected document/heading overflow. Visually reviewed desktop/tablet/mobile homepage and page compositions. Exercised carousel, pastry filtering, six-frame lightbox and close control, route cleanup (one home pin; zero after leaving), mobile Escape/focus restoration. Fixed scrubbed chapter text overlap and lightbox crop containment. Historical console CSS errors were fixed; current pages render.

Limits: Latest production build failed EPERM creating .next-production/server/app/about; an earlier pre-recovery Webpack build passed, which does not validate this redesign. Shell HTTP is denied EACCES; browser testing works. Font acquisition failed, so typography intentionally uses installed Bodoni/Didot/Georgia fallbacks. Forced reduced motion, physical touch, no-JS, Lighthouse and axe were not runtime measured.

Next: Run npm run build in an unrestricted user terminal or CI. Complete measured accessibility/performance and device acceptance before release. Confirm business facts/menu, domain and email delivery credentials; configure durable deployment rate limiting.

Git: Writes are blocked in this session. User instructed continuing without Git. No commits created; 150 meaningful local commits remains unmet. No history rewrite, remote or push.

## Logo and navigation refinement

Replaced the displayed JPEG plaque with a generated transparent refinement of the supplied wordmark, preserving its bean/cup details. Original files remain available. Added matching SVG/32px PNG favicon and 180px Apple icon through metadata. Rebalanced header columns, increased link hit areas, added active pills, refined CTA and mobile menu spacing. Desktop 1440px and mobile 390px inspected; no document overflow. Mobile dialog opens/closes; Escape exercised. Typecheck/lint passed and recovery CSS parsed. Git and production-build blockers above remain unchanged.

Navigation follow-up: removed header tagline; reduced header height from 112px to 84px on desktop and 94px to 76px on mobile.

Motion cursor: added a spring-following brass halo using Motion values (no React updates for coordinates), interactive-target enlargement and press feedback. Keeps native pointer precision; hides over form fields/dialogs and on window exit/blur/scroll. Fine-pointer/hover capability and reduced-motion preferences control activation, with live preference updates and listener cleanup. Typecheck and lint passed. Runtime cursor movement could not be visually verified because the browser connection became unavailable; desktop pointer acceptance remains pending. No new Git or production-build claims.

Readability fix: replaced the absolute editorial photo layout with reserved grid columns and a separate full-width copy row; mobile stacks heading, photo and copy. Added an overflow-contained image wrapper so enlarged art-directed crop cannot escape over surrounding content. Browser geometry confirmed no heading/photo or body/photo overlap at 1440/768/390; tablet screenshot inspected; no document overflow at these widths. CSS parses.

Menu scroll imagery: featured study now follows item rows entering the viewport reading band using IntersectionObserver, with hover/focus support, item counter/caption, overlapping Motion opacity/position/scale transitions and reduced-motion instant updates. Filters reset selection and reconnect observer; cleanup disconnects it. Added a compact sticky image on mobile. Existing licensed assets are explicitly editorial studies, with shared images/crops for products lacking exact photography. Browser: Cold Brew selected with beans study; PageDown advanced to Dark Chocolate Tart; mobile Pastries filter showed its two items and reset to Butter Croissant, no document overflow at 390px. Typecheck and lint passed.

Menu active-item clarity: added warm background, brass left rule, emphasized item title and an explicit In view badge to the single row matching the featured image. Browser confirmed Butter Croissant active row/badge matches featured caption. Typecheck passed.

Menu art-direction refinement: removed boxed active background, side border and In view badge. Active item now uses roast-coloured display type, an enlarged italic brass index and a shared Motion reading rule; image caption uses italic display typography. Browser screenshot inspected and confirmed one active rule, matching item title and no badges. Typecheck passed.

Menu background accents: added original decorative SVG coffee-branch and cup-ring linework in faint brass, clipped to the page behind content with pointer events disabled and aria-hidden. Slow CSS transform loops stop for reduced motion; mobile edge placement stays outside reading areas. Browser opening inspected: two vectors mounted, no document overflow. Typecheck/lint passed; CSS parses.

Extended decorative linework to Gallery (exhibition arches and framing circles), Our Story (coffee botanical and radial seal), and Contact (coffee postmark and envelope). Reusable server component, faint brass strokes, edge-clipped, non-interactive, aria-hidden, slow transform-only animation disabled for reduced motion. Browser checked all three routes: two vectors each and no document overflow at current viewport; Contact opening visually inspected. Typecheck and lint passed.

Back to top: added shared floating circular up-arrow after 75% of viewport / maximum 600px scroll. Click returns to page opening and focuses H1 for keyboard continuity; smooth scroll becomes instant with reduced motion. Passive listener and route-aware cleanup; safe-area spacing on mobile. Typecheck/lint passed. Browser verification attempt timed out, so click/scroll runtime acceptance is pending.

## Product-matched menu photography

Replaced all ten menu mood-image mappings with distinct local Pexels product photographs. Moved item names, category, descriptions, image/alt text and provenance into src/data/menu.ts; rendering now reads the active item's own image, avoiding a separate string-key mapping. Corrected sample names to match photos (Flat White, Iced Caramel Latte, Americano, Iced Latte, Chocolate & Strawberry Tart); removed unsupported oat-milk wording. Retained sample-menu status, no invented prices or confirmed availability. Added visible photographer/source links and full-image containment so mobile crops do not hide the dish.

Checks: all ten unique WebP files decoded and dimensions validated; contact sheet and replacement candidate photos visually inspected. Typecheck/lint passed. Browser verified loaded matching Chocolate & Strawberry Tart and Cold Brew images, synchronized row/title, Iced filter returned Iced Latte/Cold Brew, mobile Iced Latte loaded without document overflow at 390px. Desktop Cold Brew reviewed at 1440px. Full provenance and bytes in docs/MENU_PHOTOGRAPHY.md. Historical mood-study notes above are superseded for the Menu page.

Menu header background: integrated supplied public/images/bean-drawing.png (actual filename, 2000 x 2000 with alpha) as a decorative CSS background at 12% opacity desktop / 9% mobile, fading toward section bottom. Replaced overlapping ring accent in opening. CSS parses; browser header visually inspected with readable typography. Back-to-top button also exercised successfully during review.

Homepage hero film: integrated supplied public/video/coffee-bean.mp4 (9,190,154 bytes), muted looping inline playback with existing GSAP reveal. Added accessible pause/play control, warm readability overlay, image/poster fallback, reduced-motion opt-out (video not mounted), viewport/tab-visibility pausing and cleanup. Browser decoded 1920x1080, 10-second video at readyState 4; autoplay, pause and resume confirmed. Desktop reviewed at 1440px with no document overflow. Typecheck/lint passed. Original video bytes retained.

Gallery header photograph: integrated supplied public/images/hot-coffee.jpg (90,590 bytes) as a full-width dark photographic opening. Added warm cream/brass typography, left readability gradient and responsive crop, preserving six-frame gallery contents. Typecheck/lint passed; CSS parses. Browser preview attempt timed out, so final live visual review remains pending.

Navbar consistency: removed the homepage-only cinematic-header variant. Home now uses the exact shared cream navigation, dark logo/links, spacing, CTA and mobile menu styling used on the other four pages. Only the active link differs by route. Typecheck passed.

Correction: restored the approved homepage transparent cinematic navbar. All routes now share cinematic-header for cream logo/links, CTA and mobile toggle styling; non-home routes use a dark roast backing in normal flow to keep the same light navigation legible above cream page content. Home retains its original overlay placement.

Transparent navigation correction: removed dark backing on secondary pages and positioned navigation over each opening. Cream pages use dark foreground; Gallery retains light foreground over its dark photograph. Added opening top spacing so headings clear the overlay; landing navbar unchanged. CSS parses.

Content edit across all five pages: removed repeated decorative slogans, edition labels and duplicate footer/mobile-menu copy; shortened home narrative and About paragraphs; reduced Menu/Gallery introduction text; consolidated Contact's repeated pending-business details into one short notice. Preserved headings, actionable links, menu descriptions, source credits, sample-menu disclosure, form-delivery status and privacy text. Typecheck/lint passed for the copy changes; final decorative text removals use existing valid markup.

Our Story header: integrated supplied public/images/cappucino-coffee.jpg (170,057 bytes) as full-width background, replacing the previous separate interior photograph. Added dark gradient, cream/brass title treatment and responsive crop. About transparent navbar now uses light foreground like Gallery/Home; landing styling unchanged. Typecheck/lint passed; CSS parses. Browser preview timed out, so live visual review is pending.

Bean photograph replacement: Home ritual and Gallery now reference supplied public/images/coffee-beans.jpg instead of beans.webp. Alt text describes the cream cup and beans; removed the old photographer attribution from the replacement and hardcoded gallery source suffix to avoid miscrediting it. Original files retained.

Footer redesign: replaced previous stacked phrase/link block with an editorial invitation, circular contact action, numbered five-link navigation index and oversized original Brewly wordmark. Dark roast/cream/brass styling with faint supplied bean pattern, responsive two-column mobile index and reduced-motion hover treatment. Added configurable Brand image sizes so the large footer signature requests adequate resolution. Typecheck/lint passed during implementation; final Brand sizes typecheck rerun. Live browser preview timed out, so final visual acceptance remains pending.

Carousel control stability: added a responsive text stage sized by hidden, aria-hidden measurements of all three slides. Visible animated text overlays that reserved space; category, title, description and tasting note are included. Controls and menu link now retain their position without clipping longer copy or relying on a fixed pixel height. Browser cycled all three slides at 1280px: controls document top stayed 5637.35px and stage height stayed 277.75px throughout. Typecheck/lint passed.
