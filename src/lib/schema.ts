import { site } from '../data/site';

// Typed schema.org builders. They return plain objects without `@context`;
// `JsonLd.astro` adds `@context` (and wraps arrays in `@graph`). All URLs are absolute, from `site.url`.

type SchemaNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/** Absolute URL for a site path (or a path/URL already absolute). */
export function absoluteUrl(path: string): string {
  return new URL(path, site.url).href;
}

function isoDate(date: Date | string): string {
  return (date instanceof Date ? date : new Date(date)).toISOString();
}

export function localBusiness(): SchemaNode {
  return {
    '@type': 'ElectricalContractor',
    '@id': absoluteUrl('/#business'),
    name: site.name,
    url: site.url,
    logo: absoluteUrl('/apple-touch-icon.png'),
    image: absoluteUrl('/android-chrome-512x512.png'),
    telephone: `+${site.contact.whatsappNumber.replace(/\D/g, '')}`,
    openingHoursSpecification: {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: site.openingHoursSpec.days.map((day) => `https://schema.org/${day}`),
      opens: site.openingHoursSpec.opens,
      closes: site.openingHoursSpec.closes,
    },
    email: site.contact.email,
    sameAs: [site.contact.instagramUrl],
    address: {
      '@type': 'PostalAddress',
      streetAddress: site.address.streetAddress,
      addressLocality: site.address.locality,
      addressRegion: site.address.region,
      addressCountry: site.address.country,
    },
    areaServed: [
      ...site.areaServed.map((area) => ({
        '@type': 'AdministrativeArea',
        name: area,
      })),
      { '@type': 'City', name: site.address.locality },
    ],
  };
}

export function breadcrumbList(items: BreadcrumbItem[]): SchemaNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function service(input: { name: string; description: string; path: string }): SchemaNode {
  return {
    '@type': 'Service',
    name: input.name,
    description: input.description,
    url: absoluteUrl(input.path),
    provider: { '@type': 'LocalBusiness', name: site.name, url: site.url },
    areaServed: site.areaServed.map((area) => ({
      '@type': 'AdministrativeArea',
      name: area,
    })),
  };
}

export function blogPosting(input: {
  title: string;
  description: string;
  path: string;
  pubDate: Date | string;
  updatedDate?: Date | string;
  image?: string;
  author?: string;
  keyword?: string;
  section?: string;
  wordCount?: number;
  citations?: string[];
}): SchemaNode {
  const organization = { '@type': 'Organization', name: site.name, url: site.url };
  return {
    '@type': 'BlogPosting',
    headline: input.title,
    description: input.description,
    inLanguage: 'pt-BR',
    mainEntityOfPage: absoluteUrl(input.path),
    url: absoluteUrl(input.path),
    datePublished: isoDate(input.pubDate),
    dateModified: isoDate(input.updatedDate ?? input.pubDate),
    image: absoluteUrl(input.image ?? '/og-image.png'),
    author: input.author ? { '@type': 'Person', name: input.author, worksFor: organization } : organization,
    publisher: organization,
    ...(input.keyword ? { keywords: input.keyword } : {}),
    ...(input.section ? { articleSection: input.section } : {}),
    ...(input.wordCount ? { wordCount: input.wordCount } : {}),
    ...(input.citations && input.citations.length > 0 ? { citation: input.citations } : {}),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

/** Adapter for service pages (`servicos` collection, field `faq`): `{pergunta, resposta}[]` → `FaqEntry[]`. */
export function fromServiceFaq(faq: { pergunta: string; resposta: string }[]): FaqEntry[] {
  return faq.map((item) => ({ question: item.pergunta, answer: item.resposta }));
}

export function faqPage(items: FaqEntry[]): SchemaNode {
  return {
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}
