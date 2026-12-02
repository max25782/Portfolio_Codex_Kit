import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { projectPath, siteOrigin } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = siteOrigin();
  if (!origin) return [];
  return ['/', '/projects', '/experience', '/about', '/contact', ...projects.map(({ slug }) => projectPath(slug))]
    .map((path) => ({ url: new URL(path, origin).href }));
}
