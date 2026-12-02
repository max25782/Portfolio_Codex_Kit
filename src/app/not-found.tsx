import Link from 'next/link';

export default function NotFound() {
  return <div className="wrap page"><h1>Page not found</h1><p className="lede">Browse the engineering case studies.</p><Link className="button primary" href="/projects">View projects</Link></div>;
}
