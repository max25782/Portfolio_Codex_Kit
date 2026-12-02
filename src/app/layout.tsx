import type { Metadata } from 'next';
import Link from 'next/link';
import { Navigation } from '@/components/navigation';
import { Theme } from '@/components/theme';
import { contactMethods, footerContacts } from '@/content/contact';
import { description, name, role } from '@/content/profile';
import { siteOrigin } from '@/lib/site';
import { resumeHref } from '@/lib/resume';
import { themeScript } from '@/lib/theme';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: siteOrigin(),
  title: { default: name + ' | ' + role, template: '%s | ' + name },
  description,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const origin = siteOrigin();
  const person = {
    '@context': 'https://schema.org', '@type': 'Person', name, jobTitle: role,
    url: origin?.href, sameAs: [contactMethods.linkedin.href, contactMethods.github.href],
  };
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
    <body>
      <a className="skip-link" href="#main">Skip to main content</a>
      <header className="site-header"><div className="wrap header-inner">
        <Link className="wordmark" href="/">{name}</Link>
        <Navigation resume={resumeHref()} />
        <Theme />
      </div></header>
      <main id="main" tabIndex={-1}>{children}</main>
      <footer className="site-footer"><div className="wrap footer-inner">
        <p><strong>{name}</strong><br />Software &amp; AI Engineering</p>
        <div className="flex flex-wrap items-center gap-x-6">{footerContacts.map(({ label, href }) => <a className="text-link" key={label} href={href}>{label}</a>)}<Link className="text-link" href="/contact">Contact</Link></div>
      </div></footer>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }} />
    </body>
  </html>;
}
