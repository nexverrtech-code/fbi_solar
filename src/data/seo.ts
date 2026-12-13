/**
 * Centralised SEO configuration for every route.
 * Used by the <SEO> component in the browser and by scripts/prerender.mjs
 * when generating static HTML, so metadata never depends on client JS alone.
 */
import { absoluteUrl, siteConfig } from '../config/site';
import { company } from './company';
import { categoryFaqs, categoryMeta, getProduct, productPath, productsByCategory, publishedProducts } from './products';
import { projectsPublished } from './projects';
import { supportFaqs } from './faqs';
import { images, socialImage } from './images';
import type { SiteImage } from '../types';
import {
  breadcrumbSchema,
  faqSchema,
  organizationSchema,
  serviceListSchema,
  serviceSchema,
  websiteSchema,
} from '../components/seo/StructuredData';

export interface Crumb {
  name: string;
  path: string;
}

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  canonical: string;
  image: string;
  imageAlt: string;
  type: 'website' | 'article';
  noindex: boolean;
  jsonLd: Record<string, unknown>[];
  breadcrumbs: Crumb[];
  sitemap?: { priority: number; changefreq: 'weekly' | 'monthly' | 'yearly' };
  /** Above-the-fold image to preload in the static HTML (largest contentful paint). */
  preloadImage?: SiteImage;
  /** `sizes` value matching how the preloaded image is displayed. */
  preloadSizes?: string;
}

const BRAND = company.shortName;
/** Matches the `sizes` of the photo in <PageBanner>. */
const BANNER_SIZES = '(min-width: 1024px) 45vw, 100vw';
const HOME: Crumb = { name: 'Home', path: '/' };

interface PageDef {
  title: string;
  description: string;
  crumbs?: Crumb[];
  image?: string;
  imageAlt?: string;
  noindex?: boolean;
  jsonLd?: () => Record<string, unknown>[];
  sitemap?: RouteSeo['sitemap'];
  /** Use the title as-is, without the brand suffix. */
  rawTitle?: boolean;
  preloadImage?: SiteImage;
  /** `sizes` value matching how the preloaded image is displayed. */
  preloadSizes?: string;
}

const solarItems = () => productsByCategory('solar');
const waterItems = () => productsByCategory('water');

const staticPages: Record<string, PageDef> = {
  '/': {
    title: 'FBI Solar & Water | Solar and Water Treatment Solutions in Erode',
    rawTitle: true,
    description:
      'Solar company in Erode since 2014. Rooftop solar, solar water heaters, RO water purifiers, STP and ETP equipment, with installation and service support.',
    jsonLd: () => [organizationSchema(), websiteSchema()],
    sitemap: { priority: 1, changefreq: 'monthly' },
    preloadImage: images.heroSolar,
    preloadSizes: '(min-width: 1024px) 60vw, 100vw',
  },
  '/about': {
    title: 'About Our Company in Thindal, Erode',
    description:
      'FBI Solar and Water Renewable Energy Solutions has served customers from Thindal, Erode since 2014 with solar and water treatment products, installation and service.',
    crumbs: [HOME, { name: 'About Us', path: '/about' }],
    jsonLd: () => [organizationSchema()],
    sitemap: { priority: 0.7, changefreq: 'yearly' },
    preloadImage: images.residential,
    preloadSizes: BANNER_SIZES,
  },
  '/solar': {
    title: 'Solar Panel Installation in Erode',
    description:
      'Solar panel installation in Erode for homes, businesses and industries. Rooftop solar, commercial systems, solar power plants and solar water heaters.',
    crumbs: [HOME, { name: 'Solar Solutions', path: '/solar' }],
    image: socialImage(images.powerPlant),
    imageAlt: images.powerPlant.alt,
    preloadImage: images.powerPlant,
    preloadSizes: BANNER_SIZES,
    jsonLd: () => [serviceListSchema('Solar Solutions', solarItems(), '/solar'), faqSchema(categoryFaqs('solar'))],
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  },
  '/water': {
    title: 'Water Treatment Solutions in Erode',
    description:
      'Water treatment solutions in Erode: RO water purifiers, commercial RO systems, STP and ETP equipment, with installation and maintenance support.',
    crumbs: [HOME, { name: 'Water Solutions', path: '/water' }],
    image: socialImage(images.heroWater),
    imageAlt: images.heroWater.alt,
    preloadImage: images.heroWater,
    preloadSizes: BANNER_SIZES,
    jsonLd: () => [serviceListSchema('Water Solutions', waterItems(), '/water'), faqSchema(categoryFaqs('water'))],
    sitemap: { priority: 0.9, changefreq: 'monthly' },
  },
  '/support': {
    title: 'Solar & RO Purifier Service in Erode',
    description:
      'Request solar maintenance, RO water purifier installation, repair and servicing in Erode. Send your service request through WhatsApp or email.',
    crumbs: [HOME, { name: 'Service & Support', path: '/support' }],
    jsonLd: () => [faqSchema(supportFaqs)],
    sitemap: { priority: 0.8, changefreq: 'monthly' },
    preloadImage: images.commercialRo,
    preloadSizes: BANNER_SIZES,
  },
  '/contact': {
    title: 'Contact Us – Get a Quote in Erode',
    description:
      'Contact FBI Solar & Water in Thindal, Erode for solar and water treatment enquiries. Send your requirement through WhatsApp or email.',
    crumbs: [HOME, { name: 'Contact Us', path: '/contact' }],
    jsonLd: () => [organizationSchema()],
    sitemap: { priority: 0.8, changefreq: 'yearly' },
  },
  '/privacy-policy': {
    title: 'Privacy Policy',
    description: 'How the FBI Solar & Water website handles information when you send an enquiry through WhatsApp or email.',
    crumbs: [HOME, { name: 'Privacy Policy', path: '/privacy-policy' }],
    sitemap: { priority: 0.2, changefreq: 'yearly' },
  },
  '/terms': {
    title: 'Terms & Conditions',
    description: 'Terms for using the FBI Solar & Water website and the information it provides.',
    crumbs: [HOME, { name: 'Terms & Conditions', path: '/terms' }],
    sitemap: { priority: 0.2, changefreq: 'yearly' },
  },
  '/404': {
    title: 'Page Not Found',
    description: 'The page you were looking for could not be found.',
    noindex: true,
  },
};

if (projectsPublished) {
  staticPages['/projects'] = {
    title: 'Projects – Solar and Water Installations in Erode',
    description: 'Selected solar and water treatment projects completed by FBI Solar & Water in Erode and nearby areas.',
    crumbs: [HOME, { name: 'Projects', path: '/projects' }],
    sitemap: { priority: 0.7, changefreq: 'monthly' },
  };
}

function build(path: string, def: PageDef): RouteSeo {
  const crumbs = def.crumbs ?? [];
  const jsonLd = [...(def.jsonLd?.() ?? [])];
  if (crumbs.length > 1) jsonLd.push(breadcrumbSchema(crumbs));
  return {
    path,
    title: def.rawTitle ? def.title : `${def.title} | ${BRAND}`,
    description: def.description,
    canonical: absoluteUrl(path),
    image: absoluteUrl(def.image ?? siteConfig.defaultOgImage),
    imageAlt: def.imageAlt ?? `${company.shortName} – solar and water solutions in Erode`,
    type: 'website',
    noindex: Boolean(def.noindex),
    jsonLd,
    breadcrumbs: crumbs,
    sitemap: def.noindex ? undefined : def.sitemap,
    preloadImage: def.preloadImage,
    preloadSizes: def.preloadSizes ?? '(min-width: 1024px) 50vw, 100vw',
  };
}

/** Returns SEO data for any path. Unknown paths get the 404 definition. */
export function getSeo(pathname: string): RouteSeo {
  const path = normalisePath(pathname);
  const page = staticPages[path];
  if (page) return build(path, page);

  const match = /^\/(solar|water)\/([a-z0-9-]+)$/.exec(path);
  if (match) {
    const product = getProduct(match[1], match[2]);
    if (product) {
      const cat = categoryMeta[product.category];
      return build(path, {
        title: product.seo.title,
        description: product.seo.description,
        crumbs: [HOME, { name: cat.title, path: cat.path }, { name: product.shortName, path }],
        image: socialImage(product.image),
        imageAlt: product.image.alt,
        jsonLd: () => [serviceSchema(product, path), faqSchema(product.faqs)],
        sitemap: { priority: 0.8, changefreq: 'monthly' },
        preloadImage: product.image,
      });
    }
  }
  return { ...build('/404', staticPages['/404']), canonical: absoluteUrl('/404') };
}

export function normalisePath(pathname: string): string {
  const p = pathname.split(/[?#]/)[0].replace(/\/+$/, '');
  return p === '' ? '/' : p;
}

/** Every public route that should be prerendered (including /404). */
export function prerenderRoutes(): string[] {
  return [...Object.keys(staticPages), ...publishedProducts.map(productPath)];
}

/** Routes that belong in sitemap.xml. */
export function sitemapRoutes(): RouteSeo[] {
  return prerenderRoutes()
    .map(getSeo)
    .filter((s) => !s.noindex && s.sitemap);
}
