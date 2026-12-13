import { useEffect, useRef } from 'react';
import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { LazyMotion, MotionConfig, m } from 'motion/react';

const loadFeatures = () => import('../ui/motionFeatures').then((mod) => mod.default);
import { Header } from './Header';
import { Footer } from './Footer';
import { SEO } from '../seo/SEO';

/** Scrolls to the top (or to a #hash target) after navigation and moves focus for screen readers. */
function useRouteFocus() {
  const { pathname, hash } = useLocation();
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (hash) {
      const target = document.getElementById(decodeURIComponent(hash.slice(1)));
      if (target) {
        target.scrollIntoView();
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const main = document.getElementById('main');
    main?.focus({ preventScroll: true });
  }, [pathname, hash]);
}

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const firstRender = useRef(true);
  useRouteFocus();
  useEffect(() => {
    firstRender.current = false;
  }, []);

  return (
    <LazyMotion features={loadFeatures} strict>
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="fixed top-3 left-3 z-[100] -translate-y-24 rounded-lg bg-forest px-4 py-3 font-semibold text-white shadow-lg transition-transform focus:translate-y-0"
      >
        Skip to main content
      </a>
      <SEO />
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {/* Fade new pages in after client navigation. The first, prerendered page is shown immediately. */}
        <m.div
          key={pathname}
          initial={firstRender.current ? false : { opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </m.div>
      </main>
      <Footer />
    </MotionConfig>
    </LazyMotion>
  );
}
