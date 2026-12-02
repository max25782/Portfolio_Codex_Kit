import { CaseImages } from '@/components/case-images';
import { aduMedia } from '@/content/adu-media';
import { dianaMedia } from '@/content/diana-media';
import { finniMedia } from '@/content/finni-media';
import { aluminMedia } from '@/content/alumin-media';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PlatformDiagram } from '@/components/platform-diagram';
import { Diagram } from '@/components/diagram';
import { ExternalLinks, ProjectCard } from '@/components/work';
import { projects } from '@/content/projects';
import { projectLinks } from '@/content/links';
import { pageMetadata, projectPath } from '@/lib/site';

const mediaByProject = new Map<string, Partial<Record<string, import('@/content/alumin-media').CaseImage[]>>>([
  ['alumincrm', aluminMedia], ['adu-360', aduMedia], ['diana-myuri', dianaMedia], ['finni', finniMedia],
]);

type Props = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  return pageMetadata(project.title, project.summary, projectPath(slug));
}

export default async function CaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();
  const related = projects.filter((item) => item.slug !== slug && item.category === project.category);
  return <div className="wrap page">
    <article>
      <nav className="breadcrumb" aria-label="Breadcrumb"><Link href="/projects">Work</Link><span aria-hidden="true">/</span><span aria-current="page">{project.name}</span></nav>
      <header className="case-head">
        <p className="eyebrow">{project.category}</p>
        <h1>{project.title}</h1><p className="lede">{project.summary}</p>
        {project.tldr && <section className="reading mb-6" aria-labelledby="case-tldr">
          <h2 className="!text-xl" id="case-tldr">TL;DR</h2>
          <ul className="muted mt-2 list-disc space-y-1 pl-5">
            {project.tldr.map(({ label, text }) => <li key={label}><strong>{label}</strong> · {text}</li>)}
          </ul>
        </section>}
        <dl className="case-details">
          <div><dt>Role</dt><dd>{project.role}</dd></div>
          <div><dt>Status</dt><dd>{project.status}</dd></div>
          {project.timeline && <div><dt>Timeline</dt><dd>{project.timeline}</dd></div>}
        </dl>
        <ul className="stack" aria-label="Technology stack">{project.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
        <ExternalLinks links={projectLinks[slug]} />
      </header>
      <Diagram steps={project.flow} caption={project.diagram} />
      <div className={slug === 'alumincrm' ? 'case-body with-index' : 'case-body'}>
        {slug === 'alumincrm' && <nav className="case-index" aria-label="On this page">
          <p>On this page</p><ul>{project.sections.map(({ id, title }) => <li key={id}><a href={'#' + id}>{title}</a></li>)}</ul>
        </nav>}
        <div className="reading">{project.sections.map(({ id, title, paragraphs }) => {
          const images = mediaByProject.get(slug)?.[id];
          return <section id={id} key={id}>
          <h2>{title}</h2>{paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {slug === 'alumincrm' && id === 'system' && <PlatformDiagram />}
          {images && <CaseImages slug={slug} images={images} />}
          </section>;
        })}</div>
      </div>
    </article>
    <section className="section"><h2>Related work</h2>
      <div className="project-grid">{(related.length ? related : projects.slice(0, 2)).map((item) => <ProjectCard key={item.slug} project={item} />)}</div>
      <Link className="text-link mt-4" href="/projects">All engineering projects <span aria-hidden="true">↗</span></Link>
    </section>
  </div>;
}
