import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, m } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { mainNav } from '../../data/navigation';
import type { NavItem } from '../../types';
import { Arrow } from '../ui/Button';

const isActive = (pathname: string, to: string) => (to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`));

/** Text link with a thin underline bar for hover and the active page. */
const linkClass = (active: boolean) =>
  `relative inline-flex min-h-10 items-center px-2.5 text-[0.9rem] font-medium transition-colors after:absolute after:inset-x-2.5 after:bottom-1 after:h-[2px] after:origin-left after:bg-current after:transition-transform after:duration-300 ${
    active ? 'text-forest after:scale-x-100' : 'text-ink/75 after:scale-x-0 hover:text-forest hover:after:scale-x-100'
  }`;

function Dropdown({ item }: { item: NavItem }) {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const wrapRef = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const active = isActive(pathname, item.to);
  const menuId = `menu-${item.to.slice(1)}`;
  const water = item.to === '/water';

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!wrapRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const openNow = () => {
    window.clearTimeout(closeTimer.current);
    setOpen(true);
  };
  const closeSoon = () => {
    closeTimer.current = window.setTimeout(() => setOpen(false), 140);
  };

  return (
    <li
      ref={wrapRef}
      className="relative flex items-center"
      onPointerEnter={(e) => e.pointerType === 'mouse' && openNow()}
      onPointerLeave={(e) => e.pointerType === 'mouse' && closeSoon()}
      onBlur={(e) => {
        if (!wrapRef.current?.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link to={item.to} aria-current={pathname === item.to ? 'page' : undefined} className={`${linkClass(active)} !pr-1`}>
        {item.label}
      </Link>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${item.label} menu`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-8 items-center justify-center rounded-[var(--radius-sm)] text-ink/60 hover:text-forest"
      >
        <ChevronDown aria-hidden="true" className={`size-4 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <m.div
            id={menuId}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 4 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute top-full left-0 z-50 w-[21rem] pt-3"
          >
            <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-white shadow-[var(--shadow-lift)]">
              <span aria-hidden="true" className={`block h-[3px] w-full ${water ? 'bg-water' : 'bg-gold'}`} />
              <ul className="p-2">
                {item.children?.map((child) => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      className={({ isActive: a }) =>
                        `group flex items-start justify-between gap-3 rounded-[var(--radius-sm)] px-3 py-2.5 transition-colors hover:bg-ivory focus-visible:bg-ivory ${a ? 'bg-ivory' : ''}`
                      }
                    >
                      <span>
                        <span className="block text-[0.92rem] font-semibold text-ink">{child.label}</span>
                        {child.description && (
                          <span className="mt-0.5 line-clamp-2 block text-[0.8rem] leading-snug text-muted">{child.description}</span>
                        )}
                      </span>
                      <Arrow className={`mt-1 size-4 ${water ? 'text-water-700' : 'text-gold-700'}`} />
                    </NavLink>
                  </li>
                ))}
              </ul>
              <Link
                to={item.to}
                className={`group flex items-center justify-between border-t border-line bg-ivory/60 px-5 py-3 text-sm font-semibold ${
                  water ? 'text-water-700' : 'text-forest'
                } hover:bg-ivory`}
              >
                View all {item.label.toLowerCase()} <Arrow />
              </Link>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </li>
  );
}

export function Navbar() {
  const { pathname } = useLocation();
  return (
    <nav aria-label="Main" className="hidden xl:block">
      <ul className="flex items-center gap-1">
        {mainNav.map((item) =>
          item.children ? (
            <Dropdown key={item.to} item={item} />
          ) : (
            <li key={item.to}>
              <Link to={item.to} aria-current={pathname === item.to ? 'page' : undefined} className={linkClass(isActive(pathname, item.to))}>
                {item.label}
              </Link>
            </li>
          ),
        )}
      </ul>
    </nav>
  );
}
