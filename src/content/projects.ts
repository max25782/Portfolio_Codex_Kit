export type Section = { id: string; title: string; paragraphs: string[] };

export type ProjectCardMedia = {
  image?: string;
  composition?: string[];
  phoneFrame?: boolean;
  illustration?: 'stereo' | 'services' | 'audio';
  position?: string;
  accent: string;
  gradientStart?: string;
  fallback: string;
};

export type Project = {
  cardMedia: ProjectCardMedia;
  slug: string;
  name: string;
  title: string;
  tagline: string;
  category: 'AI & SaaS' | 'Web & Cloud' | 'Immersive' | 'Mobile/Enterprise';
  role: string;
  status: string;
  timeline?: string;
  summary: string;
  tldr?: { label: string; text: string }[];
  stack: string[];
  flow: string[];
  diagram: string;
  sections: Section[];
};

export const projects: Project[] = [
  {
    cardMedia: { image: 'dashboard', composition: ['technical-drawing', '3d-configurator'], position: 'left center', accent: '79, 129, 233', fallback: 'CRM workflow' },
    slug: 'alumincrm',
    name: 'AluminCRM',
    title: 'AluminCRM — AI-Powered ERP, CAD & Manufacturing Automation Platform',
    tagline: 'From customer acquisition to manufacturing — one integrated platform.',
    category: 'AI & SaaS',
    role: 'Founder & Product Engineer',
    status: 'Production (owner-reported)',
    timeline: 'Founder since Aug 2025 · Current product developed over eight months',
    summary: 'A multi-tenant ERP, CRM, CPQ and CAD platform built independently over eight months, connecting sales, engineering design, production preparation, finance and AI.',
    tldr: [
      { label: 'What', text: 'Multi-tenant ERP, CRM, CPQ and CAD platform for aluminum construction and manufacturing.' },
      { label: 'Stack', text: 'Next.js, NestJS, PostgreSQL, AWS and applied AI.' },
      { label: 'Role', text: 'Founder and product engineer. I designed and built the platform independently.' },
      { label: 'Result', text: 'Built over eight months, supports four languages and is used in production (owner-reported). Founder since August 2025.' },
    ],
    stack: ['TypeScript', 'Next.js', 'React', 'NestJS', 'Three.js', 'Supabase / PostgreSQL', 'Redis', 'AWS S3', 'AWS CDK / ECS', 'Amazon Bedrock', 'Gemini', 'Whisper', 'Turborepo', 'Zod', 'Jest / Vitest'],
    flow: ['Lead intake', 'CAD & 3D', 'Configure & quote', 'Sign & create deal', 'Manufacturing & operations'],
    diagram: 'Conceptual product workflow. Quote signature creates a deal. A separate CAD approval authorizes preparation of manufacturing documentation.',
    sections: [
      { id: 'challenge', title: 'The challenge', paragraphs: [
        'Site measurements, pricing, drawings, procurement lists, cutting plans and finances are often handled in disconnected tools. I designed and built AluminCRM to connect those activities and eliminate repeated entry across stages.',
        'I use the system in day-to-day aluminum construction work, from site measurements through manufacturing preparation and financial management.',
      ] },
      { id: 'sales', title: 'Sales, CPQ & signing', paragraphs: [
        'A salesperson creates a dimensioned design on site, configures materials and options, and previews it in 3D. A single offer can include multiple pergolas, roofing, glazing, screens, railings, stock items and extras. CPQ calculates prices, discounts and VAT.',
        'Pricing and terms snapshots preserve the commercial state of the offer. Offer number allocation is delegated to a PostgreSQL RPC. The reviewed code includes a parallel allocation test and pricing regression tests.',
        'The quotation PDF includes itemized prices, specifications and a link to a read-only interactive 3D model. Customers can sign on the web and download the signed PDF. Signature marks the quotation approved and creates a deal. Management can then initiate procurement and manufacturing.',
        'Salespeople see their own offers. Management can inspect employee offers in a separate view, and an explicit Save to CRM action makes an offer visible in the main CRM.',
      ] },
      { id: 'cad', title: 'CAD & manufacturing', paragraphs: [
        'Reusable geometry code handles polygon area, near-orthogonal contour normalization, rectangular decomposition, miter joints, sections and lamella zones. Length-independent angular tolerances distinguish drafting drift from intentional diagonal edges.',
        'After CAD approval, the workflow produces fabrication drawings, section dimensions, bills of materials, procurement and cutting lists, and a manufacturing PDF package. Cutting-stock heuristics account for kerf, profile and color groupings, segmentation and reusable offcuts.',
      ] },
      { id: 'operations', title: 'ERP, workforce & finance', paragraphs: [
        'Inventory connects custom profiles, suppliers, stock tracking and e-commerce orders. Deal-linked shifts track multiple workers and factor daily pay and employer costs into profitability.',
        'Finance workflows cover cash flow, recurring expenses, checks, debt, supplier costs, payroll, invoice review, VAT forecasts and monthly close.',
      ] },
      { id: 'ai', title: 'Applied AI', paragraphs: [
        'The internal Claude assistant uses Amazon Bedrock RETURN_CONTROL action groups. A company-scoped CRM dispatcher handles bounded calls for deals, leads, offers, analytics and workers, with timeouts.',
        'A separate Gemini assistant captures public customer inquiries and supports human callback. The platform also includes Whisper speech recognition.',
      ] },
      { id: 'system', title: 'System design & tenancy', paragraphs: [
        'The npm workspaces and Turborepo monorepo contains the Next.js CRM and its route handlers, landing and company sites, a NestJS profiles API and a profiles store. Shared packages include pergola-core, pergola-drawing, pergola-3d-preview, plan-editor and shared-types.',
        'Supabase PostgreSQL and row-level security complement tenant context, membership-based tenant resolution, RBAC and shared auth guards. Localized responsive web interfaces support English, Hebrew, Russian and Serbian.',
        'S3 stores media, with HEIC/HEIF conversion, EXIF orientation handling, Supabase metadata and CMS publication. Redis is part of the stack. AWS CDK defines ECS Fargate, ECR, an ALB, ACM and Secrets Manager for the profiles API. That configuration describes intended infrastructure. Deployment topology remains unverified.',
      ] },
      { id: 'marketing', title: 'Marketing integrations', paragraphs: [
        'Leads capture source and timestamp from website webhooks and Facebook and Instagram via Zapier. TikTok integration is reported, with transport unconfirmed. Tenants request integrations from a catalog for manual administrator configuration. Campaign attribution remains outside the implemented scope.',
      ] },
      { id: 'website', title: 'Pashkovsky Group website', paragraphs: [
        'The public company site presents aluminum construction services, pergola models and completed work. Its Hebrew interface uses a right-to-left layout, with English and Russian available from the language switcher.',
        'The site is the customer-facing companion to the AluminCRM publishing workflow described above.',
      ] },
      { id: 'evidence', title: 'Evidence & outcomes', paragraphs: [
        'The current product was developed independently over eight months. I use it in daily operations and report adoption by multiple companies. The platform includes two distinct AI assistants and four supported languages.',
        'Reviewed implementation examples include itemized pricing snapshots, concurrent numbering tests, and geometry and cut-list tests. The review established the presence of test code. Execution results were unavailable.',
      ] },
      { id: 'tradeoffs', title: 'Tradeoffs & limitations', paragraphs: [
        'Cutting optimization uses a practical heuristic with material and offcut constraints. Global optimality and structural certification are outside its scope. Finance supports operational decisions. Formal accounting certification is outside its scope.',
      ] },
    ],
  },
  {
    cardMedia: { image: 'progress', phoneFrame: true, accent: '205, 111, 58', fallback: 'Learning flow' },
    slug: 'finni', name: 'Finni', title: 'Finni — A Financial Literacy Game for Kids with ADHD',
    tagline: 'A financial literacy game for kids aged 8–14 with ADHD, built around hands-on missions and choices with virtual money.', category: 'AI & SaaS', role: 'Independent software project',
    status: 'Application development',
    summary: 'Finni is a financial literacy game designed for children aged 8–14 with ADHD. Players learn by making choices with virtual money: managing an allowance, saving for something they want, or deciding how much to charge at a lemonade stand. Each mission gives them a clear goal and a chance to see how their decisions play out. Quick challenges, visible progress, and an AI character who plays the role of a seller give kids different ways to stay engaged and practice.',
    stack: ['Next.js', 'React', 'TypeScript', 'Claude', 'ElevenLabs', 'Supabase', 'PostgreSQL', 'PGlite', 'Playwright'],
    flow: ['Learning activity', 'Safety filters & budgets', 'Claude structured response', 'Signed speech request'],
    diagram: 'Conceptual request flow. ElevenLabs handles approved speech. Supabase holds family data behind authentication and row-level security.',
    sections: [
      {id:'challenge', title:'Challenge & contribution', paragraphs:['I built the game around concrete decisions and visible progress. The Russian and Hebrew versions include virtual savings, XP progression, a Claude-powered character for negotiation and debate, voice mode, and parent settings.']},
      {id:'implementation', title:'System design', paragraphs:['Next.js API routes use client and server personal-data filtering, distress-response rules, request and character budgets, and structured responses. Signed speech tokens gate ElevenLabs requests, with an LRU cache for audio.', 'Supabase Auth, family and parent PIN controls, row-level security and private schema helpers support family data. The implementation includes local storage, cloud sync code and consent-aware analytics.']},
      {id:'evidence', title:'Evidence & limitations', paragraphs:['The source includes schema, progression, analytics and RTL test cases. Usage and deployment were unverified. In-memory rate limiting is instance-local, and pattern filters and prompts provide limited safety guarantees.']},
    ],
  },
  {
    cardMedia: { image: 'brand-storytelling', position: '85% center', accent: '164, 112, 122', fallback: 'Content delivery' },
    slug:'diana-myuri', name:'Diana Myuri', title:'Diana Myuri — Creative Portfolio & CMS Platform',
    tagline:'Full-stack creative portfolio and CMS', category:'Web & Cloud', role:'End-to-end full-stack development',
    status:'Commercial website',
    summary:'A custom platform for a creative director that combines editorial presentation, content management, lead handling and cloud media delivery.',
    stack:['Next.js', 'React', 'TypeScript', 'Tailwind', 'Motion', 'Zustand', 'Supabase', 'AWS S3', 'Cloudflare Workers', 'Resend', 'next-intl'],
    flow:['Public site & admin', 'Next.js routes', 'Supabase & notifications', 'S3 media delivery'],
    diagram:'Conceptual application flow. Browsers upload media directly to S3 with presigned requests. Cloudflare Worker code defines a media delivery path.',
    sections:[
      {id:'challenge',title:'Challenge & contribution',paragraphs:['Build the public portfolio and its administration tools from scratch. I implemented project pages, project and media management, lead status tracking and Resend notifications.']},
      {id:'implementation',title:'System design',paragraphs:['Next.js App Router serves bilingual English and Hebrew pages, with RTL layouts and SEO routes. API routes connect to Supabase and Resend. Presigned uploads support images, video and PDFs without proxying the files through the application server.', 'The implementation includes lazy media, prefetching, Zod validation and Turnstile verification code.']},
      {id:'evidence',title:'Evidence & limitations',paragraphs:['The commercial website is the public work sample. The case describes media delivery code and leaves the active CDN topology unconfirmed.']},
    ],
  },
  {
    cardMedia: { image: 'panorama-entry', position: '68% center', accent: '56, 145, 145', fallback: 'Tour workflow' },
    slug:'adu-360', name:'ADU 360°', title:'ADU — Interactive Real Estate Experience',
    tagline:'Interactive property visualization', category:'Immersive', role:'Web application development',
    status:'Commercial client project',
    summary:'An interactive property catalog for the US ADU housing market with panoramic tours, interior configuration and design-package comparison.',
    stack:['Next.js', 'React', 'TypeScript', 'Photo Sphere Viewer', 'Redux Toolkit', 'Tailwind', 'Motion', 'Service Workers', 'Sharp', 'Resend'],
    flow:['JSON property catalog', 'Scene & finish state', 'Cubemap viewer', 'Room navigation'],
    diagram:'Conceptual viewer flow. A service worker applies separate cache policies to imagery, property data and navigation.',
    sections:[
      {id:'challenge',title:'Challenge & contribution',paragraphs:['Let prospective buyers explore spaces and finishes across desktop, mobile and iPad. I built cubemap tours with room markers, finish selection and JSON-driven house data, with Redux Toolkit tracking the scene and configuration.']},
      {id:'implementation',title:'System design & caching',paragraphs:['The PWA optimizes imagery with Sharp and WebP and loads the viewer lazily using SSR-safe imports. The service worker uses CacheFirst for static assets and panoramas, StaleWhileRevalidate for JSON, and NetworkFirst for HTML, with navigation preload and cache cleanup.', 'Onboarding, preferences, address autocomplete and an email route round out the catalog workflow.']},
      {id:'evidence',title:'Evidence & limitations',paragraphs:['The reviewed implementation includes asset preloading and cache policies. Live deployment, complete offline behavior and performance benchmarks remain unverified.']},
    ],
  },
  {
    cardMedia: { illustration: 'stereo', accent: '119, 121, 207', fallback: 'Stereo viewer architecture' },
    slug:'vr-house', name:'VR-House', title:'VR-House — Browser-Based VR Research',
    tagline:'Stereoscopic mobile VR research', category:'Immersive', role:'Engineering research & development',
    status:'Research prototype',
    summary:'A browser-based panorama experiment focused on stereoscopic mobile VR, motion tracking, compatibility and lifecycle management.',
    stack:['Next.js', 'React', 'TypeScript', 'Photo Sphere Viewer', 'Stereo Plugin', 'Gyroscope Plugin', 'AWS S3', 'Jest', 'React Testing Library'],
    flow:['Panorama & cubemap', 'Compatibility checks', 'Stereo & gyroscope', 'Recovery & fallback'],
    diagram:'Conceptual lifecycle. The prototype accounts for motion permission and compatibility before activating stereoscopic controls.',
    sections:[
      {id:'challenge',title:'Challenge & contribution',paragraphs:['Explore stereoscopic panorama viewing on mobile browsers. I integrated stereo, gyroscope and cubemap plugins and built compatibility, logging, recovery and fallback modules.']},
      {id:'implementation',title:'System design',paragraphs:['The prototype handles iOS motion permission and uses React hooks, error boundaries, retries and timeouts to manage the viewer lifecycle. It also includes an S3 presign route and local tunnel development setup.']},
      {id:'evidence',title:'Evidence & limitations',paragraphs:['The source contains lifecycle and compatibility code and unit and integration test sources. Immersive WebXR support, native headset compatibility and device validation remain unverified.']},
    ],
  },
  {
    cardMedia: { illustration: 'services', accent: '53, 146, 127', fallback: 'Service architecture' },
    slug:'warehouse', name:'Warehouse', title:'Warehouse Platform — Microservices Migration',
    tagline:'Enterprise backend and microservices', category:'Mobile/Enterprise', role:'Senior Full-Stack Developer at ALP ITSM', timeline:'Jan–Dec 2024',
    status:'Professional experience',
    summary:'Contributed to a warehouse and inventory platform, leading a migration toward NestJS microservices and introducing gRPC for service communication.',
    stack:['NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'RabbitMQ', 'gRPC', 'React Native', 'Redux Toolkit'],
    flow:['Warehouse & Android workflows', 'NestJS service boundaries', 'gRPC & RabbitMQ'],
    diagram:'Conceptual logical view based on professional experience. It shows service boundaries and communication patterns.',
    sections:[
      {id:'challenge',title:'Challenge & contribution',paragraphs:['I helped separate the monolith into Auth, Warehouse, Profile and Users service areas, worked on backend design and contributed to a React Native Android application.']},
      {id:'implementation',title:'System design',paragraphs:['Services use gRPC for service calls and RabbitMQ for order and payment processing. I worked with the DevOps team during the migration.']},
      {id:'evidence',title:'Evidence & limitations',paragraphs:['The case draws on my work at ALP ITSM and uses a high-level diagram of the migration.']},
    ],
  },
  {
    cardMedia: { illustration: 'audio', accent: '166, 116, 198', fallback: 'Playback workflow' },
    slug:'audio-guide', name:'Audio Guide', title:'Location-Based Audio Guide',
    tagline:'Location-aware mobile application', category:'Mobile/Enterprise', role:'Mobile application development',
    status:'Mobile application development',
    summary:'A React Native audio guide designed for location-aware discovery, playback and multilingual points of interest.',
    stack:['React Native', 'TypeScript', 'SQLite', 'Geolocation', 'Audio playback'],
    flow:['Location & category filters', 'Points of interest', 'Audio playback or navigation'],
    diagram:'Conceptual mobile workflow. Visitors can browse nearby points or the full catalog, then play an audio guide or open Waze navigation.',
    sections:[
      {id:'challenge',title:'Challenge & contribution',paragraphs:['Help visitors discover and listen to nearby stories. I worked on category filters, nearby and all-point views, likes, visited tracking, localization and audio playback.']},
      {id:'implementation',title:'System design',paragraphs:['The app combines geolocation, SQLite, an audio service and Waze navigation.']},
      {id:'evidence',title:'Evidence & limitations',paragraphs:['The implementation details come from my project account. Maps were temporarily disabled for performance, and app-store publication remains unverified.']},
    ],
  },
];
