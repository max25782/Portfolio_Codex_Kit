import { ArrowUpRight, Github, Globe, Linkedin, Mail, MessageCircle, Phone } from 'lucide-react';
import { CopyContact } from '@/components/copy-contact';
import { contactMethods } from '@/content/contact';
import { contact } from '@/content/profile';
import { pageMetadata } from '@/lib/site';

export const metadata = pageMetadata('Contact', 'Professional contact and engineering profiles for Maxim Schreiber.', '/contact');

const methods = [
  { ...contactMethods.email, Icon: Mail, primary: true },
  { ...contactMethods.phone, Icon: Phone, primary: false },
  { ...contactMethods.whatsapp, Icon: MessageCircle, primary: false },
  { ...contactMethods.linkedin, Icon: Linkedin, primary: false },
  { ...contactMethods.github, Icon: Github, primary: false },
];

export default function Contact() {
  return <div className="wrap page">
    <div className="reading">
      <p className="eyebrow">Contact</p>
      <h1>Let’s build something meaningful.</h1>
      <p className="lede">{contact}</p>
    </div>
    <ul className="contact-grid" aria-label="Contact methods">
      {methods.map(({ label, value, href, Icon, primary, ...method }) => <li key={label}
        className={primary ? 'contact-card contact-card--primary' : 'contact-card'}>
        <Icon size={24} className="contact-icon" aria-hidden="true" />
        <h2><a href={href}>{label}<ArrowUpRight size={18} aria-hidden="true" /></a></h2>
        <p>{value}</p>
        {primary && <p className="meta contact-primary-label">Preferred contact method</p>}
        {'copy' in method && method.copy && <CopyContact label={label} value={value} />}
      </li>)}
      <li className="contact-card contact-card--location">
        <Globe size={24} className="contact-icon" aria-hidden="true" />
        <h2>Location</h2>
        <p>Israel · Remote · Open to relocation</p>
      </li>
    </ul>
  </div>;
}
