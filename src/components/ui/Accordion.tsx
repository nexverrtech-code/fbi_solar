import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import type { Faq } from '../../types';

/** Accessible accordion (button + region). All answers stay in the static HTML for SEO; closed panels are inert. */
export function Accordion({ items, tone = 'leaf' }: { items: Faq[]; tone?: 'leaf' | 'water' | 'gold' }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const accent = tone === 'water' ? 'text-water-700' : tone === 'gold' ? 'text-gold-700' : 'text-leaf';

  return (
    <div className="divide-y divide-line overflow-hidden rounded-[var(--radius-md)] border border-line bg-white">
      {items.map((item, i) => {
        const isOpen = open === i;
        const btnId = `${baseId}-b${i}`;
        const panelId = `${baseId}-p${i}`;
        return (
          <div key={item.question}>
            <h3 className="!text-base !font-semibold">
              <button
                id={btnId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors hover:bg-ivory/60 focus-visible:bg-ivory/60 sm:px-6"
              >
                <span className="font-display">{item.question}</span>
                <Plus
                  aria-hidden="true"
                  className={`size-5 shrink-0 transition-transform duration-300 ${accent} ${isOpen ? 'rotate-45' : ''}`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={btnId}
              inert={!isOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
              }`}
            >
              <div className="overflow-hidden">
                <p className="px-5 pb-5 text-muted sm:px-6">{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
