import { CardIllustration } from '@/components/card-illustration';
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import Link from 'next/link';
import type { Project } from '@/content/projects';
import { projectPath } from '@/lib/site';
import { visibleLinks, type PublicLink } from '@/content/links';

export function ExternalLinks({ links }: { links?: PublicLink[] }) {
  return visibleLinks(links).map(({ href, label }) => <a className="text-link" key={href} href={href}>{label} <span aria-hidden="true">↗</span></a>);
}

type ProjectCardProps = { project: Project } & (
  | { variant?: 'standard' }
  | { variant: 'featured'; details: ReactNode }
);

export function ProjectCard(props: ProjectCardProps) {
  const { project, variant = 'standard' } = props;
  const { image, position, accent, gradientStart, fallback, composition, phoneFrame, illustration } = project.cardMedia;
  const featured = props.variant === 'featured';
  const href = projectPath(project.slug);
  const style = {
    '--card-accent': accent,
    '--card-fade-start': gradientStart,
  } as CSSProperties;

  return <article className={`project-card project-card--${variant}`} style={style}>
    <div className={`project-card__visual${phoneFrame ? ' project-card__visual--phone' : ''}${featured && composition ? ' project-card__visual--collage' : ''}`} aria-hidden="true">
      {image ? <div className="project-card__primary-image"><Image src={`/images/projects/${project.slug}/${image}.webp`} alt="" fill
        sizes={featured ? '(max-width: 767px) 50vw, 600px' : '(max-width: 767px) 42vw, 300px'}
        style={{ objectPosition: position }} /></div>
        : <div className="project-card__diagram">
          <CardIllustration kind={illustration} />
          <small>{fallback} · Concept illustration</small>
        </div>}
      {featured && composition?.map((file) => <div className="project-card__detail-image" key={file}>
        <Image src={`/images/projects/${project.slug}/${file}.webp`} alt="" fill sizes="(max-width: 767px) 22vw, 240px" />
      </div>)}
    </div>
    <div className="project-card__copy">
      {featured ? <p className="eyebrow">Flagship project</p> : <div className="meta">{project.category}</div>}
      <h3>{featured ? project.name : <Link href={href}>{project.name} <span className="project-card__arrow" aria-hidden="true">↗</span></Link>}</h3>
      <p className={featured ? 'feature-tagline' : undefined}>{project.tagline}</p>
      {featured
        ? <><p className="muted">{project.summary}</p><Link className="button" href={href}>Read the {project.name} case study <span className="project-card__arrow" aria-hidden="true">↗</span></Link>{props.details}</>
        : <p className="meta status">{project.status}</p>}
    </div>
  </article>;
}

export function ContactCallout() {
  return <section className="contact-callout">
    <h2>Let’s build something meaningful.</h2>
    <Link className="button primary" href="/contact">Contact <span aria-hidden="true">↗</span></Link>
  </section>;
}
