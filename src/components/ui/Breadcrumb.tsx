import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import type { Crumb } from '../../data/seo';

export function Breadcrumb({ items, light = false }: { items: Crumb[]; light?: boolean }) {
  if (items.length < 2) return null;
  return (
    <nav aria-label="Breadcrumb">
      <ol className={`flex flex-wrap items-center gap-1 text-[0.84rem] ${light ? 'text-white/70' : 'text-muted'}`}>
        {items.map((item, i) => {
          const last = i === items.length - 1;
          return (
            <li key={item.path} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={`font-medium ${light ? 'text-white' : 'text-ink'}`}>
                  {item.name}
                </span>
              ) : (
                <>
                  <Link
                    to={item.path}
                    className={`rounded-sm underline-offset-4 hover:underline ${light ? 'hover:text-white' : 'hover:text-forest'}`}
                  >
                    {item.name}
                  </Link>
                  <ChevronRight aria-hidden="true" className="size-3.5 opacity-60" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
