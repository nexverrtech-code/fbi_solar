import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Arrow } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { productsByCategory, productPath, categoryMeta } from '../../data/products';
import type { CategoryId } from '../../types';

interface Composition {
  category: CategoryId;
  number: string;
  headline: string;
  text: string;
  reverse: boolean;
}

const compositions: Composition[] = [
  {
    category: 'solar',
    number: '01',
    headline: 'Make sunlight work for you.',
    text: 'Explore solar energy systems suited to residential, commercial and industrial requirements.',
    reverse: false,
  },
  {
    category: 'water',
    number: '02',
    headline: 'The right water. The right system.',
    text: 'Explore practical water purification and treatment solutions for homes, businesses and industries.',
    reverse: true,
  },
];

function CategoryComposition({ c }: { c: Composition }) {
  const items = productsByCategory(c.category);
  const [hovered, setHovered] = useState<number | null>(null);
  const active = hovered ?? 0;
  const solar = c.category === 'solar';
  const meta = categoryMeta[c.category];
  const current = items[active] ?? items[0];
  if (!current) return null;

  return (
    <div className={`grid items-center gap-8 lg:grid-cols-[1.1fr_1fr] lg:gap-16 ${c.reverse ? 'lg:[&>*:first-child]:order-2' : ''}`}>
      {/* Photo: crossfades to the product being hovered or focused on desktop. */}
      <Reveal>
        <figure className="relative">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-ivory-200 lg:aspect-[6/5]">
            {items.map((p, i) => (
              <img
                key={p.slug}
                src={p.image.src.replace('-1280.', '-960.')}
                srcSet={p.image.srcSet}
                sizes="(min-width: 1024px) 50vw, 100vw"
                alt={i === active ? p.image.alt : ''}
                aria-hidden={i !== active}
                width={p.image.width}
                height={p.image.height}
                loading="lazy"
                decoding="async"
                className={`crossfade absolute inset-0 size-full object-cover ${i === active ? 'opacity-100' : 'opacity-0'}`}
              />
            ))}
            <span aria-hidden="true" className={`absolute top-0 ${c.reverse ? 'right-0' : 'left-0'} h-1 w-24 ${solar ? 'bg-gold' : 'bg-water'}`} />
            {current.image.illustrative && <p className="photo-note right-2.5 bottom-2.5">Representative image</p>}
          </div>
          <figcaption className="mt-3 flex items-center gap-2 text-[0.84rem] text-muted" aria-live="polite">
            <span aria-hidden="true" className={`size-1.5 rounded-full ${solar ? 'bg-gold' : 'bg-water'}`} />
            {current.name}
          </figcaption>
        </figure>
      </Reveal>

      <Reveal delay={0.06}>
        <p className={`eyebrow eyebrow-plain mb-4 ${solar ? 'eyebrow-solar' : 'eyebrow-water'}`}>
          {c.number} / {meta.label}
        </p>
        <h3 className="!text-[clamp(1.6rem,1.3rem+1.2vw,2.4rem)] !font-bold !leading-[1.12] !tracking-[-0.03em]">{c.headline}</h3>
        <p className="lead mt-4 max-w-md">{c.text}</p>

        <ul className="mt-7 border-t border-line" onPointerLeave={() => setHovered(null)}>
          {items.map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link
                to={productPath(p)}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
                className="group flex min-h-14 items-center justify-between gap-4 py-3.5"
              >
                <span className="min-w-0">
                  <span
                    className={`block font-display text-[1.05rem] font-semibold transition-colors ${
                      solar ? 'group-hover:text-gold-700' : 'group-hover:text-water-700'
                    } ${i === hovered ? (solar ? 'text-gold-700' : 'text-water-700') : 'text-ink'}`}
                  >
                    {p.shortName}
                  </span>
                  <span className="mt-0.5 hidden text-[0.86rem] leading-snug text-muted md:line-clamp-1">{p.summary}</span>
                </span>
                <span
                  aria-hidden="true"
                  className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                    solar
                      ? 'border-gold/50 text-gold-700 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-950'
                      : 'border-water/40 text-water-700 group-hover:border-water group-hover:bg-water group-hover:text-white'
                  }`}
                >
                  <Arrow className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          to={meta.path}
          className={`group arrow-link mt-6 text-[0.95rem] ${solar ? 'text-forest' : 'text-water-700'}`}
        >
          View all {meta.title.toLowerCase()} <Arrow />
        </Link>
      </Reveal>
    </div>
  );
}

/** Editorial showcase of both business areas, replacing the old eight-card grid. */
export function EditorialSolutions() {
  return (
    <section aria-labelledby="solutions-heading" className="section bg-white">
      <div className="container-site">
        <div className="mb-10 grid gap-4 md:mb-14 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Our Solutions</p>
            <h2 id="solutions-heading">Two kinds of work. One local team.</h2>
          </div>
          <p className="lead max-w-md">
            Pick an area to see what it covers. Pricing and specifications are shared with your quotation, after we understand your site.
          </p>
        </div>
        <div className="space-y-16 md:space-y-24">
          {compositions.map((c) => (
            <CategoryComposition key={c.category} c={c} />
          ))}
        </div>
      </div>
    </section>
  );
}
