import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { ChevronDown, Mail, MapPin, X } from 'lucide-react';
import { mainNav } from '../../data/navigation';
import { company } from '../../data/company';
import { LinkButton } from '../ui/Button';
import { Logo } from '../ui/Logo';

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { pathname } = useLocation();
  const panelRef = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState<string | null>(null);

  // Close after navigating.
  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  // Scroll lock, Esc to close, focus trap, focus restore.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    const scrollbar = window.innerWidth - root.clientWidth;
    root.style.overflow = 'hidden';
    root.style.paddingRight = `${scrollbar}px`;
    const t = window.setTimeout(() => panelRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus(), 30);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key !== 'Tab' || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      root.style.overflow = '';
      root.style.paddingRight = '';
      document.removeEventListener('keydown', onKey);
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[60] xl:hidden">
          <m.div
            className="absolute inset-0 bg-forest-950/55"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-y-0 right-0 flex w-full max-w-sm flex-col bg-white shadow-2xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex h-16 items-center justify-between border-b border-line px-4">
              <Link to="/" className="rounded-md">
                <Logo compact />
                <span className="sr-only">, home page</span>
              </Link>
              <button
                type="button"
                onClick={onClose}
                data-autofocus
                className="inline-flex size-11 items-center justify-center rounded-[var(--radius-sm)] text-ink hover:bg-ivory"
                aria-label="Close menu"
              >
                <X className="size-6" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto overscroll-contain px-3 py-4">
              <ul className="space-y-0.5">
                {mainNav.map((item) => {
                  const active = item.to === '/' ? pathname === '/' : pathname.startsWith(item.to);
                  if (!item.children) {
                    return (
                      <li key={item.to}>
                        <Link
                          to={item.to}
                          aria-current={pathname === item.to ? 'page' : undefined}
                          className={`flex min-h-12 items-center border-l-2 px-3 text-[1.02rem] font-semibold ${
                            active ? 'border-forest bg-ivory text-forest' : 'border-transparent text-ink hover:bg-ivory'
                          }`}
                        >
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  const isOpen = expanded === item.to;
                  const subId = `sub-${item.to.slice(1)}`;
                  return (
                    <li key={item.to}>
                      <div className={`flex items-center border-l-2 ${active ? 'border-forest bg-ivory' : 'border-transparent'}`}>
                        <Link
                          to={item.to}
                          aria-current={pathname === item.to ? 'page' : undefined}
                          className={`flex min-h-12 flex-1 items-center px-3 text-[1.02rem] font-semibold ${
                            active ? 'text-forest' : 'text-ink hover:bg-ivory'
                          }`}
                        >
                          {item.label}
                        </Link>
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          aria-controls={subId}
                          aria-label={`Show ${item.label}`}
                          onClick={() => setExpanded(isOpen ? null : item.to)}
                          className="inline-flex size-12 items-center justify-center rounded-[var(--radius-sm)] text-ink/70 hover:bg-ivory"
                        >
                          <ChevronDown aria-hidden="true" className={`size-5 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                      </div>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <m.ul
                            id={subId}
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="ml-4 overflow-hidden border-l border-line pl-2"
                          >
                            {item.children.map((child) => (
                              <li key={child.to}>
                                <Link
                                  to={child.to}
                                  aria-current={pathname === child.to ? 'page' : undefined}
                                  className={`flex min-h-11 items-center rounded-[var(--radius-sm)] px-3 text-[0.96rem] ${
                                    pathname === child.to ? 'font-semibold text-forest' : 'text-ink/85 hover:bg-ivory'
                                  }`}
                                >
                                  {child.label}
                                </Link>
                              </li>
                            ))}
                          </m.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="space-y-3 border-t border-line bg-ivory/60 p-4">
              <LinkButton to="/contact#enquiry" variant="primary" size="lg" className="w-full">
                Get a Quote
              </LinkButton>
              <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-sm text-muted hover:text-forest">
                <Mail className="size-4" aria-hidden="true" /> {company.email}
              </a>
              <p className="flex items-center gap-2 text-sm text-muted">
                <MapPin className="size-4" aria-hidden="true" /> Thindal, Erode – {company.address.postalCode}
              </p>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  );
}
