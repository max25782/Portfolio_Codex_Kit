# Case studies — approved factual baseline and English copy

Use this as the content source. The following prose is a proposed public draft. Facts about personal contribution and live usage are owner-reported; repository observations are based on selected files, not exhaustive code audits. Do not infer verified deployment, security certification, test success or performance benchmarks. Show status accurately and only use approved links/media. No fabricated screenshots. All seven cases are separate except AluminCRM modules, which stay within one flagship case.

## 01 — AluminCRM (`alumincrm`)
**Title:** AluminCRM — AI-Powered ERP, CAD & Manufacturing Automation Platform
**Tagline:** From customer acquisition to manufacturing and financial intelligence.
**Role:** Founder & Product Engineer / independent development. **Status:** Production (owner-reported; used by multiple companies). **Timeline:** current product developed over eight months (owner-reported; not a claim that the entire project began eight months ago). Founder role since Aug 2025 per CV.

### Overview
I designed and built a multi-tenant business platform for aluminum construction companies, connecting sales, engineering design, manufacturing preparation, inventory, workforce management, financial reporting and applied AI. I use the system myself in day-to-day business operations, which allows me to validate workflows against real customer and manufacturing requirements.

### Challenge
Sales measurements, pricing, drawings, purchase lists, cutting plans and business finances are often maintained in disconnected tools. The platform unifies those activities and eliminates repeated entry between stages.

### End-to-end workflow
1. Advertising and website inquiries arrive in the centralized Leads module. Website webhooks; Facebook and Instagram via Zapier; TikTok integration (transport not confirmed). Source and timestamp stored. Campaign attribution is not implemented. Each tenant can select/request integrations from a catalog, including Google; administrator configures them manually. Do not claim self-service OAuth or live Google lead ingestion.
2. A salesperson visits the customer, measures a site and creates a technical drawing in an interactive CAD-style editor. Edit geometry, dimensions and product options; visualize in 3D.
3. CPQ (Configure, Price, Quote): price pergolas automatically based on configuration; multiple pergolas in one offer, Santaf polycarbonate roofing, glazing options, manual/electric ZIP screens, railings, fences, stock items and extras such as LED and drainage. Calculate totals, VAT and discounts. No claim of tax/legal compliance certification.
4. Generate quotation PDF with itemized prices, technical specifications, visualizations and a link to a read-only interactive 3D model. Share via WhatsApp/email or save to CRM. The customer can sign on the web and download the signed PDF.
5. Role/record visibility: salesperson sees own offers; administrator/management can inspect employee offers via a separate view. Explicit Save to CRM makes an offer visible in main CRM. Customer signature automatically moves the offer to Approved Quotation (הצעת מחיר מאושרת) and creates a deal. Management can then initiate procurement and manufacturing. Do not claim procurement order is placed automatically.
6. CAD approval (separate from customer quote signature): generate fabrication drawings, dimensions and section layout, bill of materials, procurement lists, cutting lists, cutting stock optimization, manufacturing PDF package. Define actual steps from code before exposing a demo.
7. Inventory and stock: custom aluminum profiles, suppliers, stock tracking and connected e-commerce orders. Do not imply automatic stock reservation unless verified.
8. Workforce: shifts associated with deals, multiple workers, daily pay deducted from deal profitability, employer costs, pension, estimated income tax and national insurance. Finance: daily/weekly/monthly cash flow, incoming/outgoing balance, scheduled and recurring expenses, checks, debt, supplier costs, payroll, invoice uploads/approval/missing invoices, VAT forecasts and monthly close. Financial reporting supports decision-making; not formal accounting certification.

### Engineering details (separate anchored sections)
- **Platform & tenancy:** npm workspaces/Turborepo monorepo; apps/crm Next.js route handlers, apps/landing, apps/site, apps/profiles-api NestJS, apps/profiles-store; five reusable packages: pergola-core, pergola-drawing, pergola-3d-preview, plan-editor, shared-types. Supabase PostgreSQL/RLS, tenant context, RBAC, shared auth guards, membership-based tenant resolution. No blanket claim that all backend is NestJS. Four languages: English, Hebrew, Russian, Serbian; RTL/LTR and responsive web (not native mobile).
- **CAD & manufacturing:** reusable domain code for polygon area, near-orthogonal contour normalization/decomposition, frame joints, miter, section dimensions, beams, lamella zones, bill of materials, stock nesting. `packages/pergola-core/src/rectangleDecomposition.ts` uses length-independent angular tolerances to distinguish drafting drift from diagonal edges. `bom/nest.ts` implements first-fit style cutting-stock heuristics, kerf, profile/color grouping, segmentation and reusable-offcut thresholds. Heuristic, not globally optimal solver. No claim of structural safety calculation or regulatory approval.
- **CPQ & consistency:** `apps/crm/lib/offers/offer-pricing-snapshot.ts` creates itemized pricing snapshots; terms snapshots, deal price synchronization and regression tests are present. `allocate-offer-number.ts` delegates atomic number allocation to PostgreSQL RPC; parallel test checks 20 unique allocations. Database function was not independently inspected in this review. Customer-signing/approval workflow reported by owner and supported by example offer PDF.
- **AI:** internal Amazon Bedrock (Claude) agent using RETURN_CONTROL action groups, CRM function dispatcher for deals/leads/offers/analytics/workers, company context, timeout and bounded tool calls. Public customer assistant uses Gemini; captures inquiries and supports human callback (do not claim confirmed calendar scheduling). Whisper speech recognition per CV/owner. No autonomous financial execution or custom model training claim.
- **Cloud:** AWS CDK definitions for Profiles API: ECS Fargate, ECR, ALB, ACM, Secrets Manager, Docker. S3 media, HEIC/HEIF to WebP conversion and EXIF orientation, Supabase metadata, CMS publication to company website. Redis/Upstash, Vercel. Distinguish IaC configuration from independently verified deployment. CV additionally reports AWS EC2/Lambda and GitHub Actions; use only after deployment evidence is verified.
- **Testing:** repository tree contained 207 paths matching test/spec naming (excluding CDK output); examples cover geometry, cut lists, concurrency, isolation, pricing, cash flow, AI. Do not present as 207 passing tests; tests were not run. Prefer showing concrete examples without a count.

### Outcomes / metrics
Built independently over eight months; two distinct AI assistants; four languages; multiple companies using platform (owner report). More than ₪3M business income tracked according to reviewed CRM screenshots; optional public metric only with owner approval and definition. This is not AluminCRM revenue, valuation, ARR or profit; do not add separate cash flow metrics together. CV has older ₪1.8M project volume wording; reconcile before publishing updated CV. Avoid fabricated time savings.

### Public draft closing
By linking engineering design with sales and operations, AluminCRM turns a customer inquiry into an approved deal and a manufacturing documentation package while keeping the financial lifecycle in the same business platform.

**Stack:** TypeScript, Next.js, React, NestJS, Three.js, Supabase/PostgreSQL, Redis, AWS S3, AWS CDK/ECS, Amazon Bedrock, Gemini, Whisper, Turborepo, Zod, Jest/Vitest.
**Links:** https://alumincrm.com (owner CV, verify destination); source https://github.com/max25782/pashkovsky-pergolas (public, hold from portfolio until repository privacy/security check); case study internal. Demo/video pending. See ASSETS.

## 02 — Finni (`finni`)
**Title:** Finni — AI-Powered Financial Education Platform
**Role:** Independent software project. **Status:** source implementation available; deployment and usage not verified.
**Summary:** An interactive learning platform designed for children aged 7–14, combining virtual money, educational quests, AI-assisted negotiations and age-aware conversations in Russian and Hebrew.
**Challenge:** Make financial concepts understandable through guided practice rather than abstract lessons.
**Contribution:** Claude-powered mentor, negotiation and debate arenas with structured responses, gamified XP and progression, virtual savings, parent settings, voice mode and ElevenLabs TTS. Client/server pattern-based personal-data filtering, distress-response rules, request and character budgets, signed speech tokens, LRU audio cache. Supabase Auth, family/parent PIN controls, RLS and private schema helpers; localStorage mode and cloud sync code; consent-aware product analytics and SQL views. Tests for schema, analytics, language/RTL and progression.
**Architecture:** Next.js API → safety filters → Claude → bounded structured result; signed allowed speech → ElevenLabs; Supabase for family data. Root README is older than migrations and code. In-memory rate limiting is instance-local; child safety is not guaranteed by regex or prompts. No claim of production certification, COPPA compliance, verified users or successful tests.
**Stack:** Next.js 15, React 19, TypeScript, Anthropic Claude, ElevenLabs, Supabase, PostgreSQL, PGlite, Playwright.
**Links:** https://github.com/max25782/finni-site-3 (public); live demo pending verified URL.

## 03 — Diana Myuri (`diana-myuri`)
**Title:** Diana Myuri — Creative Portfolio & CMS Platform
**Role:** End-to-end full-stack development from scratch (owner-confirmed). **Status:** commercial website; live URL provided.
**Summary:** A custom portfolio and administration platform for a creative director, combining editorial project presentation, content management, lead handling and cloud media delivery.
**Contribution:** Public work/detail pages, project/media/lead administration, lead statuses, Resend notifications, direct-to-S3 presigned uploads for images/videos/PDF, Cloudflare Worker CDN code, lazy media and prefetching, bilingual EN/HE RTL, SEO routes, Zod validation and Turnstile verification code.
**Architecture:** Next.js App Router / API routes → Supabase and Resend; browser → S3 signed upload; Cloudflare CDN delivery (CloudFront setup scripts also exist; do not claim both live). Private security note: selected handlers use service-role Supabase and middleware excludes API routes; verify route auth and private attachments before any admin screenshots/demo. Do not put security notes into public marketing copy or imply security verified.
**Stack:** Next.js 15, React 19, TypeScript, Tailwind 4, Framer Motion, Zustand, Supabase, S3, Cloudflare Workers, Resend, next-intl.
**Links:** https://www.dianamyuri.com/ (verify); private repo https://github.com/max25782/diana-new — internal reference only, never render source link.

## 04 — ADU 360° (`adu-360`)
**Title:** ADU — Interactive Real Estate Experience
**Role:** Web application development. **Status:** commercial client project; live deployment not verified.
**Summary:** An interactive property catalog for the US ADU housing market, supporting immersive panoramic tours, interior configuration and comparison of design packages.
**Contribution:** Photo Sphere Viewer cubemap rendering, room navigation via markers, color/finish selection, JSON-driven house data, Redux Toolkit scene and configuration state, mobile/iPad PWA, image optimization with Sharp/WebP, onboarding/preferences, Google address autocomplete, Resend email route.
**Performance:** custom Service Worker CacheFirst for static/panoramas, StaleWhileRevalidate for JSON, NetworkFirst for HTML, navigation preload, cache cleanup, message-triggered asset preloading; lazy SSR-safe imports. Do not claim complete offline functionality, zero load times or benchmark without testing. Chat UI exists but completion not confirmed. Three.js was installed but not directly used by owner for this project; do not put it in stack or claim custom Three.js renderer.
**Stack:** Next.js 15, React, TypeScript, Photo Sphere Viewer, Cubemap Adapter, Markers Plugin, Redux Toolkit, Tailwind, Framer Motion, PWA, Service Workers, Sharp, Resend.
**Links:** https://github.com/max25782/my-360-viewer (public; confirm client permission before linking assets); live pending.

## 05 — VR-House (`vr-house`)
**Title:** VR-House — Browser-Based VR Research
**Role:** Engineering/R&D project. **Status:** prototype; device validation and deployment not verified.
**Summary:** A browser-based panorama experiment focused on stereoscopic mobile VR, motion tracking, compatibility and robust lifecycle management.
**Contribution:** Photo Sphere Viewer stereo/gyroscope/cubemap plugins; custom VRManager, BrowserCompatibility, VRErrorHandler, VRFallbacks, recovery, logging, React error boundaries/hooks, iOS permission handling, retry/timeout strategies, unit/integration test sources, S3 presign route and LocalTunnel development.
**Limitations:** WebXR capability detection exists, not proof of immersive WebXR implementation; do not claim native VR headset compatibility, passing tests or measured reliability. Demo must be optional and consent-based.
**Stack:** Next.js, React, TypeScript, Photo Sphere Viewer, Stereo Plugin, Gyroscope Plugin, Cubemap Adapter, AWS S3, Jest, React Testing Library.
**Links:** https://github.com/max25782/vr-house (public); demo pending.

## 06 — Warehouse / ALP ITSM (`warehouse`)
**Title:** Warehouse Platform — Microservices Migration
**Role:** Senior Full-Stack Developer at ALP ITSM, Jan–Dec 2024 (CV). **Status:** professional experience, not personal open-source product.
**Summary:** Contributed to the evolution of a warehouse and inventory platform, leading a migration from a monolith toward NestJS microservices and introducing gRPC for service communication.
**Contribution:** backend design, Auth/Warehouse/Profile/Users service decomposition, RabbitMQ order/payment processing, React Native Android app, work with DevOps team. 130K+ registered users is the platform's scale per CV, not a claim of individually acquired users. CV also reports peaks of 30K concurrent users and ~5K concurrent orders; do not publish peak metrics without separate validation/permission. No confidential architecture or client names beyond approved employment information.
**Stack:** NestJS, TypeScript, Prisma, PostgreSQL, Redis, RabbitMQ, gRPC, React, React Native, Redux Toolkit. Kubernetes/Terraform exposure, not sole ownership.
**Links:** case study and experience page only unless owner supplies approved evidence. Do not conflate with AluminCRM or unrelated aluminum app repositories.

## 07 — Audio Guide (`audio-guide`)
**Title:** Location-Based Audio Guide
**Role:** Mobile application development. **Status:** development; publication not verified.
**Summary:** A React Native audio guide designed for location-aware discovery, playback and multilingual point-of-interest content.
**Contribution (owner-described):** home screen category filters, nearby/all points, likes, visited tracking, audio service, geolocation, Waze navigation, SQLite, localization. Maps were temporarily disabled for performance; no claim of live map or App Store release. Inspect actual repository before expanding technical detail.
**Stack:** React Native, TypeScript, SQLite, geolocation, audio playback.
**Links:** candidate https://github.com/max25782/AudioGuideApp (verify visibility and owner permission before showing); no confirmed store link.
