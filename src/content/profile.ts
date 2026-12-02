export const name = 'Maxim Schreiber';
export const role = 'Senior Software & AI Engineer';
export const description = 'Selected engineering projects by Maxim Schreiber, including AluminCRM, applied AI, full-stack SaaS, CAD and immersive web experiences.';
export const intro = 'I design and build intelligent software products from concept to production, combining full-stack engineering, applied AI, business automation and complex domain logic.';
export const location = 'Based in Israel. 5+ years of commercial software engineering experience. Open to relocation.';
export const about = 'I am a software engineer and product builder based in Israel. My work spans full-stack systems, AI applications, cloud architecture and domain-specific engineering tools. Alongside software development, I have hands-on experience in the aluminum construction business. That experience led me to build AluminCRM and validate its workflows in daily operations, from on-site measurements and quotations to manufacturing preparation and financial management. I enjoy working on technically complex products where engineering decisions have a direct effect on real users.';
export const contact = "I'm interested in Senior Full-Stack, Product Engineering, Applied AI and Founding Engineer opportunities, especially products that combine engineering depth with practical business impact.";

export const capabilities = [
  { id: 'ai', title: 'Applied AI', tags: ['LLM', 'Claude', 'Gemini', 'Bedrock', 'Tool Calling'] },
  { id: 'architecture', title: 'Product architecture', tags: ['Multi-tenant SaaS', 'RBAC', 'Domain Modeling'] },
  { id: 'backend', title: 'Backend', tags: ['Node.js', 'NestJS', 'PostgreSQL', 'Redis', 'gRPC'] },
  { id: 'frontend', title: 'Frontend', tags: ['React', 'Next.js', 'TypeScript', 'Three.js', 'React Native'] },
  { id: 'cloud', title: 'Cloud & DevOps', tags: ['AWS', 'ECS', 'S3', 'CDK', 'CI/CD'] },
  { id: 'algorithms', title: 'Engineering algorithms', tags: ['CAD', '3D', 'Computational Geometry', 'Cutting Stock'] },
] as const;

export const experience = [
  {title:'Senior Full-Stack Developer', organization:'ALP ITSM', dates:'Jan 2024–Dec 2024', detail:'Warehouse platform, NestJS microservices, gRPC, RabbitMQ and an Android application.', project:'warehouse'},
  {title:'Full-Stack Developer', organization:'Benecom Technologies', dates:'Oct 2022–Dec 2023', detail:'Corporate SaaS backend services, NestJS, Prisma, GraphQL, messaging, streaming and meeting features, and integrations.'},
  {title:'Frontend Developer', organization:'Yandex Market', dates:'Apr 2021–Aug 2022', detail:'React UI features for a large e-commerce platform and production Next.js.'},
  {title:'Full-Stack Developer Intern', organization:'SberKorus', dates:'Jul 2020–Jan 2021', detail:'React and Redux development and backend tasks.'},
];

export const founder = [
  {title:'Founder & Product Engineer', organization:'AluminCRM', dates:'Aug 2025–Present', detail:'Independent design, development and deployment of a multi-tenant B2B SaaS platform.', project:'alumincrm'},
  {title:'Founder & Business Operator', organization:'Aluminum Construction Business', dates:'2020–Present', detail:'Customer acquisition, project execution and domain validation for AluminCRM.'},
];

type ProfessionalPortrait = { src: string; alt: string; width: number; height: number };

// Set an approved portrait path and its dimensions when available.
export const professionalPortrait: ProfessionalPortrait | null = null;
