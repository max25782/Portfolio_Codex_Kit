import type { Metadata } from 'next';

const approvedSiteOrigin = 'https://maxim-schreiber.vercel.app';

const shareImage = {
  url: '/opengraph-image',
  width: 1200,
  height: 630,
  alt: 'Maxim Schreiber · Senior Software & AI Engineer',
};

export function siteOrigin(value = process.env.SITE_ORIGIN ?? approvedSiteOrigin) {
  if (!value) return undefined;
  const url = new URL(value);
  if (url.protocol !== 'https:' || url.href !== url.origin + '/') {
    throw new Error('SITE_ORIGIN must be an HTTPS origin without a path, credentials, query or hash.');
  }
  return url;
}

export function pageMetadata(title: string, description: string, path: string): Metadata {
  const origin = siteOrigin();
  return {
    title, description,
    alternates: origin ? { canonical: path } : undefined,
    openGraph: {
      title, description, type: 'website',
      url: origin ? path : undefined,
      images: origin ? [shareImage] : undefined,
    },
    twitter: origin ? { card: 'summary_large_image', title, description, images: [shareImage] } : undefined,
  };
}

export const projectPath = (slug: string) => '/projects/' + slug;
