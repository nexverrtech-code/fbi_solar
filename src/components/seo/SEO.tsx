import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { getSeo, type RouteSeo } from '../../data/seo';
import { siteConfig } from '../../config/site';
import { company } from '../../data/company';
import { serializeJsonLd } from './StructuredData';

export interface HeadTag {
  tag: 'title' | 'meta' | 'link' | 'script';
  attrs: Record<string, string>;
  content?: string;
}

/** Builds the list of managed <head> tags for a route. Shared by SSR and the browser. */
export function buildHeadTags(seo: RouteSeo): HeadTag[] {
  const tags: HeadTag[] = [
    { tag: 'title', attrs: {}, content: seo.title },
    { tag: 'meta', attrs: { name: 'description', content: seo.description } },
    { tag: 'meta', attrs: { name: 'robots', content: seo.noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large' } },
    { tag: 'meta', attrs: { property: 'og:type', content: seo.type } },
    { tag: 'meta', attrs: { property: 'og:site_name', content: company.shortName } },
    { tag: 'meta', attrs: { property: 'og:locale', content: siteConfig.locale } },
    { tag: 'meta', attrs: { property: 'og:title', content: seo.title } },
    { tag: 'meta', attrs: { property: 'og:description', content: seo.description } },
    { tag: 'meta', attrs: { property: 'og:image', content: seo.image } },
    { tag: 'meta', attrs: { property: 'og:image:alt', content: seo.imageAlt } },
    { tag: 'meta', attrs: { name: 'twitter:card', content: 'summary_large_image' } },
    { tag: 'meta', attrs: { name: 'twitter:title', content: seo.title } },
    { tag: 'meta', attrs: { name: 'twitter:description', content: seo.description } },
    { tag: 'meta', attrs: { name: 'twitter:image', content: seo.image } },
  ];
  if (!seo.noindex) {
    tags.push({ tag: 'link', attrs: { rel: 'canonical', href: seo.canonical } });
    tags.push({ tag: 'meta', attrs: { property: 'og:url', content: seo.canonical } });
  }
  for (const data of seo.jsonLd) {
    tags.push({ tag: 'script', attrs: { type: 'application/ld+json' }, content: serializeJsonLd(data) });
  }
  return tags;
}

const MARK = 'data-seo';

/** Keeps <head> in sync on client-side navigation. Static HTML already contains the same tags. */
export function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const seo = getSeo(pathname);
    const head = document.head;
    head.querySelectorAll(`[${MARK}]`).forEach((el) => el.remove());
    for (const t of buildHeadTags(seo)) {
      if (t.tag === 'title') {
        document.title = t.content ?? '';
        continue;
      }
      const el = document.createElement(t.tag);
      for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v);
      if (t.content) el.textContent = t.content;
      el.setAttribute(MARK, '');
      head.appendChild(el);
    }
  }, [pathname]);

  return null;
}
