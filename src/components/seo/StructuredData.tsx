/**
 * JSON-LD builders. Only verified business information is used. No ratings,
 * reviews, prices or availability are published.
 */
import { company } from '../../data/company';
import { absoluteUrl, siteConfig } from '../../config/site';
import type { Product } from '../../types';
import { socialImage } from '../../data/images';

type JsonLd = Record<string, unknown>;

const businessId = () => `${siteConfig.url}/#business`;
const websiteId = () => `${siteConfig.url}/#website`;

export function postalAddress(): JsonLd {
  return {
    '@type': 'PostalAddress',
    streetAddress: `${company.address.line1}, ${company.address.line2}, ${company.address.locality}`,
    addressLocality: company.address.city,
    postalCode: company.address.postalCode,
    addressRegion: company.address.region,
    addressCountry: company.address.countryCode,
  };
}

export function organizationSchema(): JsonLd {
  const schema: JsonLd = {
    '@context': 'https://schema.org',
    '@type': ['Organization', 'LocalBusiness'],
    '@id': businessId(),
    name: company.name,
    legalName: company.legalName,
    alternateName: company.shortName,
    url: absoluteUrl('/'),
    logo: absoluteUrl('/images/branding/logo-512.png'),
    image: absoluteUrl(siteConfig.defaultOgImage),
    email: company.email,
    foundingDate: String(company.foundingYear),
    description: company.shortIntro,
    address: postalAddress(),
    hasMap: company.mapsUrl,
    areaServed: [
      { '@type': 'City', name: 'Erode' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
    knowsAbout: ['Solar energy systems', 'Rooftop solar', 'Solar water heaters', 'RO water purifiers', 'Water treatment'],
  };
  if (siteConfig.phone.enabled) schema.telephone = siteConfig.phone.display;
  return stripUndefined(schema);
}

export function websiteSchema(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': websiteId(),
    url: absoluteUrl('/'),
    name: company.shortName,
    alternateName: company.name,
    inLanguage: siteConfig.language,
    publisher: { '@id': businessId() },
  };
}

export function serviceSchema(product: Product, path: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: product.name,
    serviceType: product.shortName,
    description: product.seo.description,
    url: absoluteUrl(path),
    image: absoluteUrl(socialImage(product.image)),
    provider: {
      '@type': 'LocalBusiness',
      '@id': businessId(),
      name: company.name,
      address: postalAddress(),
    },
    areaServed: [
      { '@type': 'City', name: 'Erode' },
      { '@type': 'State', name: 'Tamil Nadu' },
    ],
  };
}

export function serviceListSchema(name: string, items: Product[], path: string): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    url: absoluteUrl(path),
    itemListElement: items.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      url: absoluteUrl(`/${p.category}/${p.slug}`),
      name: p.name,
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function faqSchema(faqs: { question: string; answer: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** Serialises JSON-LD safely for embedding in a <script> element. */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(new RegExp('\\u2028', 'g'), '\\u2028')
    .replace(new RegExp('\\u2029', 'g'), '\\u2029');
}

function stripUndefined(obj: JsonLd): JsonLd {
  return Object.fromEntries(Object.entries(obj).filter(([, v]) => v !== undefined));
}
