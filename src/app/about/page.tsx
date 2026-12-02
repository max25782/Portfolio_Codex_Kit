import Image from 'next/image';
import { ContactCallout } from '@/components/work';
import { about, location, professionalPortrait, role } from '@/content/profile';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('About', 'Maxim Schreiber’s engineering approach, applied AI work and aluminum construction experience.', '/about');

const specialties = [
  'Full-Stack Engineering',
  'Applied AI & LLM Applications',
  'System Architecture',
  'SaaS Product Development',
];

export default function About() {
  return <div className="wrap page">
    <div className="about-grid">
      <div className="reading"><p className="eyebrow">{role}</p><h1>About me</h1><p className="lede">{about}</p><p>{location}</p></div>
      <aside className="about-summary" aria-labelledby="professional-summary">
        {professionalPortrait && <Image src={professionalPortrait.src} alt={professionalPortrait.alt}
          width={professionalPortrait.width} height={professionalPortrait.height} sizes="(max-width: 767px) 88vw, 400px" />}
        <h2 id="professional-summary">Professional summary</h2>
        <p className="about-experience"><strong>5+ years</strong> of commercial software engineering experience</p>
        <ul>{specialties.map((specialty) => <li key={specialty}>{specialty}</li>)}</ul>
        <p className="muted">Based in Israel. Open to remote work and relocation.</p>
      </aside>
    </div>
    <ContactCallout />
  </div>;
}
