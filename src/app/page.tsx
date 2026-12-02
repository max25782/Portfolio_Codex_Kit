import Link from 'next/link';
import { Boxes, BrainCircuit, Cloud, CodeXml, Layers, Server } from 'lucide-react';
import Image from 'next/image';
import { MotionPanel } from '@/components/motion-panel';
import { ContactCallout, ProjectCard } from '@/components/work';
import { projects } from '@/content/projects';
import { resumeHref } from '@/lib/resume';
import { capabilities, description, intro, location, name, role } from '@/content/profile';
import { pageMetadata } from '@/lib/site';

export const metadata = { ...pageMetadata(name + ' | ' + role, description, '/'), title: { absolute: name + ' | ' + role } };

const capabilityIcons = { ai: BrainCircuit, architecture: Layers, backend: Server, frontend: CodeXml, cloud: Cloud, algorithms: Boxes };

export default function Home() {
  const [flagship, ...otherProjects] = projects;
  const resume = resumeHref();
  return <div className="wrap">
    <section className="hero">
      <div>
        <p className="eyebrow">Software engineering / Applied AI</p>
        <h1>{name}</h1>
        <h2>{role}</h2>
        <p className="lede">{intro}</p>
        <p className="muted">{location}</p>
        <div className="actions"><Link className="button primary" href="#work">Explore my work <span aria-hidden="true">↓</span></Link>
          {resume && <a className="button" href={resume} download="Maxim-Schreiber-CV.pdf">Download CV</a>}
          <Link className="button" href="/contact">Contact me</Link>
        </div>
        <p className="hero-technologies muted">TypeScript · React · Node.js · AWS · Applied AI</p>
      </div>
      <MotionPanel>
        <Link href="/projects/alumincrm" className="block rounded-xl" aria-label="Read the AluminCRM case study from the cover">
          <Image className="block h-auto w-full rounded-xl" src="/alumincrm-dashboard-hero.webp" width={1600} height={994}
            sizes="(max-width: 767px) 92vw, 500px" preload
            alt="AluminCRM dashboard showing Quick Offer, deals, leads, and project modules" />
        </Link>
      </MotionPanel>
    </section>
    <section className="section" id="work">
      <div className="section-heading">
        <div><h2>Selected engineering work</h2><p className="muted">Real products, technical decisions and the systems behind them.</p></div>
        <Link className="text-link" href="/projects">All projects <span aria-hidden="true">↗</span></Link>
      </div>
      <ProjectCard project={flagship} variant="featured" details={
        <dl className="metrics">
          <div><dt>Current product development</dt><dd>8 months</dd></div>
          <div><dt>Modules</dt><dd>18</dd></div>
          <div><dt>Supported languages</dt><dd>4</dd></div>
        </dl>
      } />
      <div className="project-grid">{otherProjects.slice(0, 3).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
    <section className="section">
      <h2>Research &amp; additional work</h2>
      <div className="project-grid">{otherProjects.slice(3).map((project) => <ProjectCard key={project.slug} project={project} />)}</div>
    </section>
    <section className="section">
      <h2>Engineering capabilities</h2>
      <ul className="capabilities" aria-label="Engineering disciplines">
        {capabilities.map(({ id, title, tags }) => {
          const Icon = capabilityIcons[id];
          return <li className="capability-card" key={id}>
            <Icon size={24} aria-hidden="true" />
            <h3>{title}</h3>
            <ul className="capability-tags" aria-label={title + ' technologies'}>
              {tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
          </li>;
        })}
      </ul>
    </section>
    <section className="section section-heading">
      <div><h2>Experience</h2><p className="muted">Product ownership at AluminCRM and full-stack engineering across enterprise SaaS and e-commerce.</p></div>
      <Link className="text-link" href="/experience">View experience <span aria-hidden="true">↗</span></Link>
    </section>
    <ContactCallout />
  </div>;
}
