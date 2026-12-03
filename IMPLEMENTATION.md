# Portfolio implementation

This standalone Phase 1 site lives alongside the original specification files.

## Local development

Use Node.js 20.9 or newer and npm. The lockfile pins stable Next.js 16 (App Router), React 19, strict TypeScript 5, Tailwind CSS 4 and Motion 12. The case content is statically rendered. Motion, the navigation disclosure and the theme switch have small client boundaries.

```sh
npm ci
npm run dev
```

Open http://localhost:4000. The core site uses system fonts and local markup and requires no service credentials. The approved publication origin is https://maxim-schreiber.vercel.app. A build uses that origin when `SITE_ORIGIN` is unset, so canonicals, the Open Graph image, robots, and the sitemap are included. Set `SITE_ORIGIN` to a different approved HTTPS origin to override it. The value must be an origin with no path, credentials, query, or hash.

## Verification

```sh
npm run typecheck
npm run lint
npm test
npm run build
npx playwright install chromium
npm run test:e2e
```

To use an installed Chrome browser, run `PLAYWRIGHT_CHANNEL=chrome npm run test:e2e` instead of installing Playwright Chromium. The suite starts the production build on port 3091 in fresh browser contexts. Visual artifacts go into ignored `.private/`.

## Content and future demos

Update typed case narratives in `src/content/projects.ts` and publication controls in `src/content/links.ts`. The CV link requires both an approval flag and a local `public/resume.pdf`. Keep candidate links and raw media outside public code until cleared.

Future demonstrations can be added under the App Router playground routes specified in ARCHITECTURE.md. Keep each demo as a separate lazy-loaded client boundary with a static text fallback. PLAYGROUNDS.md defines safety and publication requirements. Phase 1 exposes case studies and conceptual diagrams.
