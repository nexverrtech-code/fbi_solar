import { lazy } from 'react';
import type { ComponentType } from 'react';
import type { RouteObject } from 'react-router-dom';
import { matchRoutes } from 'react-router-dom';

type Loader = () => Promise<{ default: ComponentType }>;
type PageComponent = ComponentType & { preload: () => Promise<void> };

/**
 * Route-level code splitting that is friendly to prerendering:
 * a page module that has already been loaded renders synchronously,
 * so hydration never has to suspend.
 */
function lazyPage(loader: Loader): PageComponent {
  let Loaded: ComponentType | null = null;
  const Lazy = lazy(async () => {
    const mod = await loader();
    Loaded = mod.default;
    return mod;
  });
  const Page = (() => (Loaded ? <Loaded /> : <Lazy />)) as unknown as PageComponent;
  Page.preload = async () => {
    if (!Loaded) Loaded = (await loader()).default;
  };
  return Page;
}

const Home = lazyPage(() => import('./pages/Home'));
const About = lazyPage(() => import('./pages/About'));
const SolarSolutions = lazyPage(() => import('./pages/SolarSolutions'));
const WaterSolutions = lazyPage(() => import('./pages/WaterSolutions'));
const ProductDetails = lazyPage(() => import('./pages/ProductDetails'));
const Projects = lazyPage(() => import('./pages/Projects'));
const Support = lazyPage(() => import('./pages/Support'));
const Contact = lazyPage(() => import('./pages/Contact'));
const PrivacyPolicy = lazyPage(() => import('./pages/PrivacyPolicy'));
const Terms = lazyPage(() => import('./pages/Terms'));
const NotFound = lazyPage(() => import('./pages/NotFound'));

export const pages = { Home, About, SolarSolutions, WaterSolutions, ProductDetails, Projects, Support, Contact, PrivacyPolicy, Terms, NotFound };

export const routes: (RouteObject & { path: string; Component: PageComponent })[] = [
  { path: '/', Component: Home },
  { path: '/about', Component: About },
  { path: '/solar', Component: SolarSolutions },
  { path: '/water', Component: WaterSolutions },
  { path: '/solar/:slug', Component: ProductDetails },
  { path: '/water/:slug', Component: ProductDetails },
  { path: '/projects', Component: Projects },
  { path: '/support', Component: Support },
  { path: '/contact', Component: Contact },
  { path: '/privacy-policy', Component: PrivacyPolicy },
  { path: '/terms', Component: Terms },
  { path: '/404', Component: NotFound },
  { path: '*', Component: NotFound },
];

/** Loads the code for the page at `pathname` (and the 404 page, which product/project routes may render). */
export async function preloadRoute(pathname: string) {
  const matches = matchRoutes(routes, pathname);
  const route = matches?.[0]?.route as (typeof routes)[number] | undefined;
  await Promise.all([route?.Component.preload(), NotFound.preload()]);
}

export async function preloadAll() {
  await Promise.all(Object.values(pages).map((p) => p.preload()));
}
