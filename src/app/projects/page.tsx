import { ProjectCard } from '@/components/work';
import { projects } from '@/content/projects';
import { pageMetadata } from '@/lib/site';

const categories = ['AI & SaaS', 'Web & Cloud', 'Immersive', 'Mobile/Enterprise'] as const;
const categoryIds = ['ai-saas', 'web-cloud', 'immersive', 'mobile-enterprise'] as const;
const description = 'Seven case studies covering applied AI, SaaS, cloud, immersive web, enterprise and mobile engineering.';
export const metadata = pageMetadata('Engineering projects', description, '/projects');

export default function Projects() {
  return <div className="wrap page">
    <h1>Engineering projects</h1><p className="lede">{description}</p>
    <nav className="actions" aria-label="Project categories">
      {categories.map((category, index) => <a className="button" key={category} href={'#' + categoryIds[index]}>{category}</a>)}
    </nav>
    {categories.map((category, index) => <section className="section" id={categoryIds[index]} key={category}>
      <h2>{category}</h2>
      <div className="project-grid">{projects.filter((project) => project.category === category).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>)}
  </div>;
}
