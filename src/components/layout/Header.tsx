import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu } from 'lucide-react';
import { Navbar } from './Navbar';
import { MobileMenu } from './MobileMenu';
import { LinkButton, Arrow } from '../ui/Button';
import { Logo } from '../ui/Logo';

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const close = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
          scrolled
            ? 'border-line bg-white/95 shadow-[0_8px_24px_-20px_rgb(16_61_50/0.45)]'
            : 'border-transparent bg-ivory'
        }`}
      >
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-[4.25rem]">
          <Link to="/" className="shrink-0 rounded-md">
            <Logo />
            <span className="sr-only">, home page</span>
          </Link>
          <Navbar />
          <div className="flex items-center gap-1.5">
            <span className="hidden sm:block">
              <LinkButton to="/contact#enquiry" variant="primary" size="sm" className="!px-4">
                Get a Quote <Arrow />
              </LinkButton>
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] text-forest hover:bg-forest/5 xl:hidden"
            >
              <Menu className="size-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>
      {/* Rendered outside <header>: its backdrop-filter would otherwise clip the fixed drawer. */}
      <MobileMenu open={menuOpen} onClose={close} />
    </>
  );
}
