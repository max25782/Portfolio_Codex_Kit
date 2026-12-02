'use client';

import Link from 'next/link';
import { Download } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';

const links = [['Work', '/projects'], ['Experience', '/experience'], ['About', '/about'], ['Contact', '/contact']] as const;

export function Navigation({ resume }: { resume?: string }) {
  const pathname = usePathname();
  return <RouteNavigation key={pathname} pathname={pathname} resume={resume} />;
}

function RouteNavigation({ pathname, resume }: { pathname: string; resume?: string }) {
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return <div className="nav-shell" onKeyDown={(event) => {
    if (open && event.key === 'Escape') {
      event.preventDefault();
      setOpen(false);
      trigger.current?.focus();
    }
  }}>
    <button ref={trigger} className="menu-toggle" type="button" aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(!open)}>Menu</button>
    <nav id="main-nav" aria-label="Main navigation" className={open ? 'nav-links open' : 'nav-links'}>
      {links.map(([label, href]) => <Link key={href} href={href}
        aria-current={pathname === href ? 'page' : pathname.startsWith(href + '/') ? 'location' : undefined}
        onClick={() => { setOpen(false); if (pathname === href && open) trigger.current?.focus(); }}>{label}</Link>)}
      {resume && <a className="button primary nav-resume" href={resume} download="Maxim-Schreiber-CV.pdf">
        <Download size={16} aria-hidden="true" /> Resume
      </a>}
    </nav>
  </div>;
}
