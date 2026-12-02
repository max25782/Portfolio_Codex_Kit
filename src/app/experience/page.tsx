import Link from 'next/link';
import { experience, founder } from '@/content/profile';
import { pageMetadata, projectPath } from '@/lib/site';

export const metadata = pageMetadata('Experience', 'Software engineering employment, founder work and education for Maxim Schreiber.', '/experience');

function Timeline({ entries }: { entries: typeof experience }) {
  return <ol className="timeline">{entries.map(({ title, organization, dates, detail, project }) =>
    <li key={organization}><p className="meta">{dates}</p><h3>{title}</h3><p>{organization}</p><p className="muted">{detail}</p>
      {project && <Link className="text-link" href={projectPath(project)}>Read the {project === 'warehouse' ? 'Warehouse' : 'AluminCRM'} case study <span aria-hidden="true">↗</span></Link>}
    </li>)}</ol>;
}

export default function Experience() {
  return <div className="wrap page">
    <h1>Experience</h1>
    <div className="experience-grid">
      <section><h2>Software engineering employment</h2><Timeline entries={experience}/></section>
      <section><h2>Founder &amp; business work</h2><Timeline entries={founder}/></section>
    </div>
    <section className="section reading"><h2>Education</h2><p>Bachelor’s Degree in Information Technology</p><p className="muted">Saint Petersburg State Institute of Technology (Technical University) · 2015–2019</p></section>
  </div>;
}
