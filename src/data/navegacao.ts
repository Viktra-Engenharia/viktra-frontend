import { getWhatsAppCtaUrl } from './site';

export interface NavItem {
  label: string;
  href: string;
}

// Routes below DO NOT EXIST until their pages are created (only once there is real content).
export const navItems: readonly NavItem[] = [
  { label: 'Sobre', href: '/sobre/' },
  { label: 'Serviços', href: '/servicos/' },
  { label: 'Obras', href: '/obras/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contato', href: '/contato/' },
];

export const navCta: NavItem = { label: 'Falar no WhatsApp', href: getWhatsAppCtaUrl('header') };

/** True for the item's own page and anything nested under it (/servicos/x/ marks Serviços). */
export function isCurrentNavItem(href: string, pathname: string): boolean {
  const withSlash = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return withSlash.startsWith(href);
}
