# Portfolio architecture

## Stack and boundaries
Next.js App Router, React, strict TypeScript, Tailwind CSS, Motion where needed; npm lockfile. Choose supported stable compatible versions at implementation time. Prefer static generation and server components for content; client components only for theme, menu, galleries and demos. No backend for v1; Vercel-compatible build. Avoid importing sensitive upstream code or bundling large demo assets into home.

```text
src/app/
  layout.tsx, page.tsx, globals.css, not-found.tsx
  projects/page.tsx, projects/[slug]/page.tsx
  experience/page.tsx, about/page.tsx, contact/page.tsx
  playground/page.tsx, playground/[slug]/page.tsx (when ready)
  sitemap.ts, robots.ts, opengraph-image.tsx
src/components/{layout,home,projects,architecture,media,playground,ui}/
src/content/{projects,profile,links}.ts
src/lib/{content,metadata,links}.ts
public/projects/<slug>/ (approved media only)
public/resume.pdf (approved version only)
tests/ (unit and browser)
```

Suggested content contract:
```ts
type Link = { label: string; href: string; kind: 'live'|'source'|'video'|'demo'; verified: boolean; approved: boolean };
type Media = { src: string; alt: string; caption: string; kind: 'image'|'video'; approved: boolean };
type Project = { slug: string; title: string; tagline: string; category: string[]; role: string; status: 'production'|'commercial'|'development'|'research'|'experience'; featured: boolean; stack: string[]; summary: string; challenge: string; contribution: string[]; architecture: string[]; highlights: string[]; outcomes: string[]; limitations: string[]; links: Link[]; media: Media[] };
```
Use typed TS content initially (no need for MDX dependency); if MDX selected, keep frontmatter schema and build-time validation. Internal case links generated from slugs. Render approved verified external links only, using descriptive names and rel=noopener for new tabs. For a public repository with privacy audit pending, use approved=false. Keep unpublished factual notes separate from public UI and client bundles.

## SEO / performance
Unique title/description, canonical URLs from an explicitly configured site origin, OG image, sitemap for published routes, robots; Person structured data with approved professional links only. No unconfirmed hostname. Optimize images, local fonts, lazy video, client bundle splitting; no third-party tracker by default. Missing media means render an intentional layout, not a broken placeholder. Build a simple custom SVG architecture component with accessible text descriptions, no graph dependency required.

## Product architecture accuracy
AluminCRM is an npm workspaces/Turborepo monorepo: apps/crm (Next.js and route handlers), apps/landing, apps/site, apps/profiles-api (NestJS), apps/profiles-store; shared packages pergola-core, pergola-drawing, pergola-3d-preview, plan-editor, shared-types. Do not describe all backend functions as NestJS. Diagram must distinguish observed code structure from actual runtime deployment. Supabase PostgreSQL, tenant context/RBAC, AWS S3, Bedrock RETURN_CONTROL, public Gemini, Redis; AWS CDK defines ECS Fargate/ALB/ECR/Secrets Manager/ACM for profiles API. Actual cloud deployment topology not independently verified.
