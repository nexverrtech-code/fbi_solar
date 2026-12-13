import { Link } from 'react-router-dom';
import { Arrow } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { images } from '../../data/images';
import type { SiteImage } from '../../types';

interface Segment {
  title: string;
  text: string;
  image: SiteImage;
  links: { label: string; to: string; tone: 'solar' | 'water' }[];
}

/**
 * Customer segments, taken from the applications already listed for each product
 * (homes, shops/offices, factories, and schools/hospitals/hostels).
 */
const segments: Segment[] = [
  {
    title: 'Homes & Residences',
    text: 'Rooftop solar, solar water heaters and RO purifiers for the kitchen.',
    image: images.residential,
    links: [
      { label: 'Residential solar', to: '/solar/residential', tone: 'solar' },
      { label: 'RO purifiers', to: '/water/ro-purifiers', tone: 'water' },
    ],
  },
  {
    title: 'Commercial Buildings',
    text: 'Solar and water treatment for offices, shops and commercial properties.',
    image: images.commercial,
    links: [
      { label: 'Commercial solar', to: '/solar/commercial', tone: 'solar' },
      { label: 'Commercial RO', to: '/water/commercial-ro', tone: 'water' },
    ],
  },
  {
    title: 'Factories & Industries',
    text: 'Solar power systems and industrial effluent treatment equipment.',
    image: images.etp,
    links: [
      { label: 'Solar power plants', to: '/solar/power-plants', tone: 'solar' },
      { label: 'ETP equipment', to: '/water/etp', tone: 'water' },
    ],
  },
  {
    title: 'Institutions',
    text: 'Hot water, drinking water and wastewater for schools, hostels and hospitals.',
    image: images.waterHeater,
    links: [
      { label: 'Solar water heaters', to: '/solar/water-heaters', tone: 'solar' },
      { label: 'STP equipment', to: '/water/stp', tone: 'water' },
    ],
  },
];

export function IndustriesServed() {
  return (
    <section aria-labelledby="industries-heading" className="section">
      <div className="container-site">
        <div className="mb-9 grid gap-4 md:mb-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-16">
          <div>
            <p className="eyebrow mb-4">Who we work with</p>
            <h2 id="industries-heading">Solutions for the way you live and work.</h2>
          </div>
          <p className="lead max-w-md">Start from your building. We will suggest the solar or water system that suits how it is used.</p>
        </div>

        <ul className="grid gap-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {segments.map((s, i) => (
            <li key={s.title}>
              <Reveal delay={i * 0.05} className="h-full">
                <article className="group grid h-full grid-cols-[6.5rem_1fr] gap-x-4 sm:flex sm:flex-col">
                  <div className="relative row-span-3 aspect-square self-start overflow-hidden rounded-[var(--radius-sm)] bg-ivory-200 sm:aspect-[4/3] sm:rounded-[var(--radius-md)] lg:aspect-[4/5]">
                    <img
                      src={s.image.src.replace('-1280.', '-640.')}
                      srcSet={s.image.srcSet}
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      alt={s.image.alt}
                      width={s.image.width}
                      height={s.image.height}
                      loading="lazy"
                      decoding="async"
                      className="zoom-img absolute inset-0 size-full object-cover"
                    />
                    <span className="absolute top-3 left-3 font-display text-[0.8rem] font-semibold text-white [text-shadow:0_1px_6px_rgb(0_0_0/0.5)]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    {s.image.illustrative && <p className="photo-note right-2 bottom-2 max-sm:hidden">Representative image</p>}
                  </div>
                  <h3 className="!text-[1.06rem] sm:mt-4 sm:!text-[1.12rem]">{s.title}</h3>
                  <p className="mt-1 text-[0.9rem] leading-relaxed text-muted sm:mt-1.5 sm:text-[0.93rem]">{s.text}</p>
                  <ul className="flex flex-wrap gap-x-4 gap-y-0 pt-1 sm:mt-auto sm:gap-x-5 sm:pt-3">
                    {s.links.map((l) => (
                      <li key={l.to}>
                        <Link
                          to={l.to}
                          className={`group/link inline-flex min-h-10 items-center gap-1.5 text-[0.88rem] font-semibold underline-offset-4 hover:underline ${
                            l.tone === 'solar' ? 'text-gold-700' : 'text-water-700'
                          }`}
                        >
                          {l.label}
                          <Arrow className="size-3.5" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-[0.78rem] text-muted sm:hidden">Photos in this section are representative images.</p>
      </div>
    </section>
  );
}
