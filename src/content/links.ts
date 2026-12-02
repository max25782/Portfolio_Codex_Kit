export type PublicLink = { label: string; href: string; approved: boolean; verified: boolean };

export const projectLinks: Record<string, PublicLink[]> = {
  alumincrm: [{ label: 'AluminCRM website', href: 'https://alumincrm.com/', approved: true, verified: true }, { label: 'Pashkovsky Group website', href: 'https://www.pashkovsky-group.com/he', approved: true, verified: true }],
  'diana-myuri': [{ label: 'Diana Myuri website', href: 'https://www.dianamyuri.com/', approved: true, verified: true }],
};

export function visibleLinks(links: PublicLink[] = []) {
  return links.filter(({ approved, verified, href }) => approved && verified && /^https:\/\/[^\s]+$/.test(href));
}
