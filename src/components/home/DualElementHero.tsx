import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarCheck2, MapPin, Wrench } from 'lucide-react';
import { Arrow, LinkButton } from '../ui/Button';
import { company } from '../../data/company';
import { images } from '../../data/images';
import type { CategoryId, SiteImage } from '../../types';

interface Panel {
  id: CategoryId;
  label: string;
  headline: string;
  text: string;
  cta: string;
  to: string;
  image: SiteImage;
  sizes: string;
  bar: string;
  labelColor: string;
  overlay: string;
}

const panels: Panel[] = [
  {
    id: 'solar',
    label: 'Solar Energy',
    headline: 'Power your world.',
    text: 'Rooftop systems, solar power plants and solar water heaters, planned around your roof and your daily use.',
    cta: 'Explore Solar Solutions',
    to: '/solar',
    image: images.heroSolar,
    sizes: '(min-width: 1024px) 60vw, 100vw',
    bar: 'bg-gold',
    labelColor: 'text-gold',
    overlay: 'from-forest-950/90 via-forest-950/45 to-forest-950/0',
  },
  {
    id: 'water',
    label: 'Water Treatment',
    headline: 'Purify your world.',
    text: 'RO purifiers for homes, commercial RO systems, and STP and ETP equipment for buildings and industries.',
    cta: 'Explore Water Solutions',
    to: '/water',
    image: images.heroWater,
    sizes: '(min-width: 1024px) 45vw, 100vw',
    bar: 'bg-water',
    labelColor: 'text-[#7cc6e6]',
    overlay: 'from-[#05202e]/90 via-[#05202e]/45 to-[#05202e]/0',
  },
];

/** Resting split is 60:40. The panel under the pointer (or keyboard focus) widens gently; both stay visible. */
const grow: Record<'none' | CategoryId, Record<CategoryId, number>> = {
  none: { solar: 3, water: 2 },
  solar: { solar: 3.5, water: 1.5 },
  water: { solar: 2.3, water: 2.7 },
};

const trust = [
  { icon: CalendarCheck2, text: `Established in ${company.foundingYear}` },
  { icon: MapPin, text: `Based in ${company.address.city}` },
  { icon: Wrench, text: 'Installation & Service Support' },
];

/**
 * "Two Elements. One Future." Both business areas are visible at once, side by side on
 * desktop and stacked on mobile. No slider, no autoplay, no tabs to discover.
 */
export function DualElementHero() {
  const [focus, setFocus] = useState<'none' | CategoryId>('none');

  return (
    <section aria-labelledby="hero-heading" className="bg-ivory">
      <div className="container-site pt-8 pb-6 md:pt-12 lg:pt-14">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr] lg:items-end lg:gap-16">
          <div className="animate-fade-up">
            <p className="eyebrow mb-5">Renewable Energy &amp; Water Solutions</p>
            <h1 id="hero-heading" className="!text-[clamp(2.4rem,1.6rem+3.4vw,4.6rem)] !leading-[1.02] !tracking-[-0.04em]">
              Better energy<span className="text-gold">.</span>
              <br />
              Cleaner water<span className="text-water">.</span>
            </h1>
          </div>
          <div className="animate-fade-up delay-1 lg:pb-2">
            <p className="lead max-w-md !text-ink/80">Practical solar and water solutions for the places we live and work.</p>
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
              <LinkButton to="/contact#enquiry" variant="primary">
                Get a Quote <Arrow />
              </LinkButton>
              <p className="flex items-center gap-2.5 font-display text-[0.92rem] font-semibold text-forest">
                <span aria-hidden="true" className="flex h-[3px] w-8 overflow-hidden rounded-full">
                  <span className="flex-1 bg-gold" />
                  <span className="flex-1 bg-water" />
                </span>
                Two Elements. One Future.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 md:mt-10 lg:h-[clamp(26rem,32vw,31rem)] lg:flex-row" onPointerLeave={() => setFocus('none')}>
          {panels.map((p, i) => (
            <article
              key={p.id}
              aria-labelledby={`hero-${p.id}-title`}
              style={{ flexGrow: grow[focus][p.id] }}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setFocus(p.id)}
              onFocus={() => setFocus(p.id)}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node)) setFocus('none');
              }}
              className={`hero-panel group relative isolate flex h-[19rem] min-w-0 flex-col lg:basis-0 justify-between overflow-hidden rounded-[var(--radius-md)] bg-forest-950 text-white sm:h-[22rem] lg:h-auto animate-photo ${
                i === 1 ? 'delay-2' : 'delay-1'
              }`}
            >
              <img
                src={p.image.src}
                srcSet={p.image.srcSet}
                sizes={p.sizes}
                alt={p.image.alt}
                width={p.image.width}
                height={p.image.height}
                loading={i === 0 ? 'eager' : 'lazy'}
                fetchPriority={i === 0 ? 'high' : 'auto'}
                decoding={i === 0 ? 'sync' : 'async'}
                className="zoom-img absolute inset-0 -z-20 size-full object-cover"
              />
              <div aria-hidden="true" className={`absolute inset-0 -z-10 bg-gradient-to-t ${p.overlay}`} />
              <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-black/50 to-transparent" />
              <span aria-hidden="true" className={`absolute top-0 left-0 h-1 w-24 ${p.bar}`} />

              <div className="flex items-start justify-between gap-3 p-5 sm:p-7">
                <p className={`text-[0.7rem] font-semibold whitespace-nowrap uppercase tracking-[0.14em] sm:text-[0.72rem] sm:tracking-[0.22em] ${p.labelColor}`}>
                  <span className="sr-only">Category: </span>
                  {String(i + 1).padStart(2, '0')} / {p.label}
                </p>
                {p.image.illustrative && <p className="text-[0.64rem] whitespace-nowrap text-white/75">Representative image</p>}
              </div>

              <div className="p-5 sm:p-7 lg:p-8">
                <h2 id={`hero-${p.id}-title`} className="!text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] !text-white">
                  {p.headline}
                </h2>
                <p className="mt-2 max-w-md text-[0.95rem] leading-relaxed text-white/80 max-sm:line-clamp-2">{p.text}</p>
                <Link
                  to={p.to}
                  className="mt-5 inline-flex min-h-11 items-center gap-3 border-b border-white/40 pb-1 text-[0.95rem] font-semibold text-white transition-colors after:absolute after:inset-0 after:content-[''] hover:border-white"
                >
                  {p.cta}
                  <span
                    aria-hidden="true"
                    className={`inline-flex size-8 items-center justify-center rounded-full ${
                      p.id === 'solar' ? 'bg-gold text-forest-950' : 'bg-water text-white'
                    }`}
                  >
                    <Arrow className="size-4" />
                  </span>
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Trust strip: verified facts only. */}
        <ul className="mt-6 grid gap-x-8 gap-y-3 border-y border-line py-4 sm:grid-cols-3 md:mt-8">
          {trust.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-center gap-3 text-[0.93rem] font-medium text-ink/85">
              <Icon className="size-[1.15rem] shrink-0 text-forest" aria-hidden="true" strokeWidth={1.75} />
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
