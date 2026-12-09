export const site = {
  name: 'Viktra',
  // Canonical domain (the apex 301-redirects here). Every absolute URL on the site is built from this.
  url: 'https://www.viktra.com.br',
  // Adds <meta name="robots" content="noindex"> while false, so the provisional .pages.dev URL isn't
  // indexed. Set to true when the final domain is connected and the page is ready to launch.
  allowIndexing: true,
  // false = production ships only the landing (+ 404); the institutional pages are removed from dist/
  // and from the sitemap, and / redirects to the landing (public/_redirects). Flip to true at website launch.
  websiteLive: false,
  slogan: 'Liberdade é produzir a própria energia',
  // Company motto for the institutional home (the landing and footer keep `slogan`).
  motto: 'Engenharia em Energia',
  // Browser UI colour (<meta name="theme-color">); keep equal to --c-orange in global.css.
  themeColor: '#fc6e00',
  contact: {
    whatsappNumber: '+55 (16) 98163-9383',
    // After-sales support line (João Correia, see `support` in team.ts).
    supportWhatsappNumber: '+55 (16) 99793-9264',
    instagramHandle: '@viktra.sc',
    instagramUrl: 'https://www.instagram.com/viktra.sc/',
    email: 'contato@viktra.com.br',
  },
  address: {
    streetAddress: 'Iwagiro Toyama, 1128',
    locality: 'São Carlos',
    region: 'SP',
    country: 'BR',
  },
  legal: {
    cnpj: '28.401.566/0001-44',
    creaSp: '5070790300',
    legalName: 'Viktra',
  },
  // Public IDs (they are visible in any page source). GA4 is configured inside the GTM container,
  // never loaded directly by the site, so there is no duplicate tag.
  analytics: {
    gtmId: 'GTM-N2KNF99T',
    ga4Id: 'G-2QPMRNMPBE',
    // GTM only loads on these hosts, so localhost and *.pages.dev previews never pollute GA4.
    hosts: ['www.viktra.com.br'] as readonly string[],
  },
  areaServed: ['São Paulo (SP)'],
  // Year Viktra started operating (confirmed 2026-11-30); null = not shown.
  foundedYear: 2021 as number | null,
  openingHours: 'Seg a sex, 7h30 às 17h30' as string | null,
  // Structured form of `openingHours` for JSON-LD (keep in sync).
  openingHoursSpec: {
    days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '07:30',
    closes: '17:30',
  },
} as const;

/**
 * Where a WhatsApp CTA lives on the page. Each location sends a slightly different
 * pre-filled message so the team can tell which part of the page produced the lead.
 */
export type CtaLocation =
  | 'nav'
  | 'hero'
  | 'calculator'
  | 'how-it-works'
  | 'social-proof'
  | 'after-sales'
  | 'after-sales-support'
  | 'faq'
  | 'final-cta'
  | 'offer'
  | 'header'
  | 'cta-band'
  | 'contact-page'
  | 'service-page'
  | 'service-hero'
  | 'service-faq'
  | 'calculator-charger'
  | 'calculator-boiler'
  | 'about-page'
  | 'project-page'
  | 'blog-post'
  | 'not-found';

export const whatsappMessages: Record<CtaLocation, string> = {
  nav: 'Olá! Vi o site da Viktra e quero falar sobre energia solar.',
  hero: 'Olá! Vi o site da Viktra e quero saber quanto posso economizar com energia solar.',
  calculator: 'Olá! Fiz a simulação no site da Viktra e quero a proposta detalhada.',
  'how-it-works': 'Olá! Quero entender como funciona a instalação de energia solar.',
  'social-proof': 'Olá! Vi as obras da Viktra e quero um orçamento de energia solar.',
  'after-sales': 'Olá! Quero saber mais sobre a garantia e o pós-venda da Viktra.',
  'after-sales-support': 'Olá! Sou cliente Viktra e preciso de suporte com o meu sistema.',
  faq: 'Olá! Tenho uma dúvida sobre energia solar.',
  'final-cta': 'Olá! Quero um orçamento de energia solar.',
  offer: 'Olá! Quero aproveitar a oferta do site da Viktra.',
  header: 'Olá! Vi o site da Viktra e quero falar sobre energia solar.',
  'cta-band': 'Olá! Quero um orçamento de energia solar.',
  'contact-page': 'Olá! Vim pela página de contato do site da Viktra.',
  'service-page': 'Olá! Vi um serviço no site da Viktra e quero um orçamento.',
  'service-hero': 'Olá! Vi um serviço no site da Viktra e quero um orçamento.',
  'service-faq': 'Olá! Li as perguntas frequentes de um serviço no site da Viktra e tenho uma dúvida.',
  'calculator-charger': 'Olá! Fiz a simulação do carregador no site da Viktra e quero a proposta detalhada.',
  'calculator-boiler': 'Olá! Fiz a simulação do boiler no site da Viktra e quero a proposta detalhada.',
  'about-page': 'Olá! Conheci a Viktra pelo site e quero conversar sobre energia solar.',
  'project-page': 'Olá! Vi uma obra no site da Viktra e quero um orçamento parecido.',
  'blog-post': 'Olá! Li um artigo no blog da Viktra e quero tirar uma dúvida.',
  'not-found': 'Olá! Vi o site da Viktra e quero falar sobre energia solar.',
};

export function getWhatsAppUrl(message: string, number: string = site.contact.whatsappNumber): string {
  const phoneNumber = number.replace(/\D/g, '');
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppCtaUrl(location: CtaLocation): string {
  return getWhatsAppUrl(whatsappMessages[location]);
}

export const fullAddress = `${site.address.streetAddress}, ${site.address.locality} - ${site.address.region}`;

/** Google Maps search link for the office address (opens the Maps app on mobile). */
export const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(fullAddress)}`;
