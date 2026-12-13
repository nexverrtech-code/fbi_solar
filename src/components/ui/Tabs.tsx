import { useId, useRef, useState } from 'react';
import type { KeyboardEvent, ReactNode } from 'react';

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

/**
 * Accessible tabs (WAI-ARIA tabs pattern, manual activation with arrow keys).
 * Every panel is rendered into the static HTML; inactive ones are `hidden`.
 * Vertical list on large screens, a scrollable row on small screens.
 */
export function Tabs({ items, label, tone = 'forest' }: { items: TabItem[]; label: string; tone?: 'forest' | 'water' | 'solar' }) {
  const [active, setActive] = useState(items[0]?.id);
  const base = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const bar = tone === 'water' ? 'before:bg-water' : tone === 'solar' ? 'before:bg-gold' : 'before:bg-forest';

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const idx = items.findIndex((t) => t.id === active);
    let next = idx;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (idx + 1) % items.length;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (idx - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    else return;
    e.preventDefault();
    setActive(items[next].id);
    refs.current[next]?.focus();
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:gap-14">
      <div
        role="tablist"
        aria-label={label}
        onKeyDown={onKeyDown}
        className="-mx-4 flex gap-1 overflow-x-auto border-b border-line px-4 lg:sticky lg:top-24 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:border-b-0 lg:border-l lg:px-0"
      >
        {items.map((t, i) => {
          const selected = t.id === active;
          return (
            <button
              key={t.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${base}-tab-${t.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`${base}-panel-${t.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActive(t.id)}
              className={`relative min-h-11 shrink-0 px-3 text-left text-[0.95rem] font-semibold whitespace-nowrap transition-colors before:absolute before:inset-x-3 before:-bottom-px before:h-0.5 before:transition-transform before:duration-300 lg:px-5 lg:before:inset-x-auto lg:before:inset-y-1 lg:before:-left-px lg:before:h-auto lg:before:w-0.5 ${bar} ${
                selected ? 'text-ink before:scale-100' : 'text-muted before:scale-0 hover:text-ink'
              }`}
            >
              {t.label}
            </button>
          );
        })}
      </div>
      <div>
        {items.map((t) => (
          <div
            key={t.id}
            id={`${base}-panel-${t.id}`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${t.id}`}
            hidden={t.id !== active}
            tabIndex={0}
            className="animate-fade-up rounded-[var(--radius-sm)] focus-visible:outline-offset-8"
          >
            {t.content}
          </div>
        ))}
      </div>
    </div>
  );
}
