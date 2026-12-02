# Acceptance and implementation checks

## Phase 0: initialize safely
- [ ] New independent folder, no upstream changes; inspect existing files, read every specification.
- [ ] Select compatible stable dependencies, record choices, lockfile, scripts `dev`, `build`, `start`, `lint`, `typecheck`, `test`, `test:e2e` (or documented equivalents).
- [ ] Private asset/claim review list; no unresolved claim or private media in public output.

## Phase 1: website
- [ ] Homepage loads without external assets or service credentials; correct positioning; AluminCRM featured, Finni and other projects accessible.
- [ ] Seven unique project pages and index, correct statuses, architecture details and approved actions. No invented URLs, inactive CTAs, missing image errors, false metrics or unapproved source links.
- [ ] Contact, experience, about, mobile nav and theme function; CV action conditional. No contact form backend needed.
- [ ] Responsive at 360/390/768/1024/1440px; no clipping or unintended horizontal scrolling; keyboard access, focus indicators, reduced motion, alt text, semantic heading levels, contrast.
- [ ] Unique metadata, sitemap, robots, canonical when origin configured, proper 404 for unknown slug. Sitemap contains published routes only.
- [ ] Build renders all static pages, no hydration errors or console errors, no network requirement for core pages.
- [ ] Content validation: unique slugs, required fields, approved URLs only, no unsupported metrics, no actual customer data. No original PDFs or secrets bundled.

## Phase 2+: demos
- [ ] Demos labelled clearly, available only when functional; no production writes or real communications.
- [ ] CAD uses approved algorithms or clearly labelled simplified demo; PDF synthetic and watermarked; input limits and error handling.
- [ ] Panorama and VR respect permissions, provide accessible fallbacks; no auto sensor access.
- [ ] Full CRM demo reviewed for tenant isolation, privilege limits, session/reset, external action restrictions, storage and AI quotas; negative tests locally. Owner explicitly approves before live link.

## Verification commands
Run `npm ci` (or initial npm install), `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, `npm run test:e2e` with local browser when available. Test core routes, nav, link conditional rendering, theme and mobile layouts. Capture desktop/mobile screenshots to local non-public artifacts. Inspect browser console and accessibility. If a check cannot run, state exact reason, not pass. No production probing. Provide final summary of files, commands and actual outcomes, pending approvals, next steps. Deployment is separate and requires owner approval.
