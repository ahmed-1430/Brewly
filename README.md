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