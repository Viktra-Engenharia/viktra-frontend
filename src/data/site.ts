export const site = {
  name: 'Viktra',
  // Canonical domain (the apex 301-redirects here). Every absolute URL on the site is built from this.
  url: 'https://www.viktra.com.br',
  // Adds <meta name="robots" content="noindex"> while false, so the provisional .pages.dev URL isn't
  // indexed. Set to true when the final domain is connected and the page is ready to launch.
  allowIndexing: false,
  slogan: 'Liberdade é produzir a própria energia',
  // Browser UI colour (<meta name="theme-color">); keep equal to --c-orange in global.css.
  themeColor: '#fc6e00',
  contact: {
    // TODO(conteudo): confirmar se há um ou dois números de WhatsApp.
    whatsappNumber: '+55 (16) 98163-9383',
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
    // TODO(conteudo): confirmar a razão social; o mockup informa "Vector A tecnologia".
    legalName: null,
  },
  // TODO(conteudo): confirmar o atendimento nos dois estados antes de publicar.
  areaServed: ['São Paulo (SP)', 'Goiás (GO)'],
  // TODO(conteudo): confirmar a abrangência antes de publicar esta afirmação.
  coverageStatement: '2 estados + de 20 cidades e sempre expandindo',
  // Year Viktra started operating (confirmed 2026-11-30); null = not shown.
  foundedYear: 2021 as number | null,
  // TODO(conteudo): horário de atendimento, ex. "Seg. a sex., 8h às 18h"; null = não exibir.
  openingHours: null as string | null,
  // TODO(conteudo): prazo real de resposta no WhatsApp, ex. "1 hora útil"; null = não exibir.
  responseTime: null as string | null,
} as const;

// TODO(conteudo): confirmar os dados de contato, endereço e registros legais do mockup.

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
  | 'faq'
  | 'final-cta'
  | 'offer'
  | 'header'
  | 'cta-band'
  | 'contact-page'
  | 'service-page'
  | 'about-page'
  | 'project-page'
  | 'blog-post';

// TODO(conteudo): revisar o texto das mensagens com a equipe que atende o WhatsApp.
export const whatsappMessages: Record<CtaLocation, string> = {
  nav: 'Olá! Vi o site da Viktra e quero falar sobre energia solar.',
  hero: 'Olá! Vi o site da Viktra e quero saber quanto posso economizar com energia solar.',
  calculator: 'Olá! Fiz a simulação no site da Viktra e quero a proposta detalhada.',
  'how-it-works': 'Olá! Quero entender como funciona a instalação de energia solar.',
  'social-proof': 'Olá! Vi as obras da Viktra e quero um orçamento de energia solar.',
  'after-sales': 'Olá! Quero saber mais sobre a garantia e o pós-venda da Viktra.',
  faq: 'Olá! Tenho uma dúvida sobre energia solar.',
  'final-cta': 'Olá! Quero um orçamento de energia solar.',
  offer: 'Olá! Quero aproveitar a oferta do site da Viktra.',
  header: 'Olá! Vi o site da Viktra e quero falar sobre energia solar.',
  'cta-band': 'Olá! Quero um orçamento de energia solar.',
  'contact-page': 'Olá! Vim pela página de contato do site da Viktra.',
  'service-page': 'Olá! Vi um serviço no site da Viktra e quero um orçamento.',
  'about-page': 'Olá! Conheci a Viktra pelo site e quero conversar sobre energia solar.',
  'project-page': 'Olá! Vi uma obra no site da Viktra e quero um orçamento parecido.',
  'blog-post': 'Olá! Li um artigo no blog da Viktra e quero tirar uma dúvida.',
};

export function getWhatsAppUrl(message: string): string {
  const phoneNumber = site.contact.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}

export function getWhatsAppCtaUrl(location: CtaLocation): string {
  return getWhatsAppUrl(whatsappMessages[location]);
}
