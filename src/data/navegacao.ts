export interface NavItem {
  label: string;
  href: string;
}

// Routes below (/servicos/, /obras/, /blog/, /contato/) DO NOT EXIST YET: they are created only once
// there is real content. Nothing uses this menu until then (see SiteLayout.astro).
export const navItems: readonly NavItem[] = [
  { label: 'Início', href: '/' },
  { label: 'Serviços', href: '/servicos/' },
  { label: 'Obras', href: '/obras/' },
  { label: 'Blog', href: '/blog/' },
  { label: 'Contato', href: '/contato/' },
];

// Points to the landing's calculator section (id="simulador").
export const navCta: NavItem = { label: 'Simular minha economia', href: '/#simulador' };
