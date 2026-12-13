import { Link } from 'react-router-dom';
import { ClipboardList, MapPinned, MessagesSquare, Wrench } from 'lucide-react';
import { Arrow } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { CustomerJourney } from './CustomerJourney';
import { company } from '../../data/company';
import { images } from '../../data/images';

const values = [
  { icon: MapPinned, title: 'Local Presence', text: 'Our office is in Thindal, Erode, so visits and service calls are close by.' },
  { icon: ClipboardList, title: 'Site-Based Planning', text: 'We look at your roof, water source and usage before we recommend anything.' },
  { icon: Wrench, title: 'Service Support', text: 'We stay reachable for maintenance and repairs after installation.' },
  { icon: MessagesSquare, title: 'Clear Communication', text: 'Plain explanations and a clear quotation, without pressure.' },
];

/** About + why choose us + customer journey, combined into one editorial band. */
export function CompanyIntroduction() {
  const photo = images.powerPlant;
  return (
    <section aria-labelledby="about-heading" className="section bg-forest text-white">
      <div className="container-site">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-16">
          <Reveal>
            <p className="eyebrow eyebrow-light mb-4">Get to know us</p>
            <h2 id="about-heading" className="!text-white">
              Local roots. Practical solutions.
            </h2>
            <p className="mt-5 max-w-xl text-[1.02rem] leading-relaxed text-white/80">
              Established in {company.foundingYear}, {company.name} is based in Thindal, Erode. We help customers choose suitable
              energy and water systems through practical product recommendations, installation and service support.
            </p>
            <p className="mt-3 max-w-xl text-[1.02rem] leading-relaxed text-white/80">
              Our business contact is {company.contactPerson}, and enquiries from this website reach the business directly.
            </p>
            <Link to="/about" className="group arrow-link mt-7 text-gold">
              More about us <Arrow />
            </Link>
          </Reveal>

          <Reveal delay={0.08}>
            <div className="relative pb-10 sm:pb-0">
              <div className="relative overflow-hidden rounded-[var(--radius-md)]">
                <img
                  src={photo.src.replace('-1280.', '-960.')}
                  srcSet={photo.srcSet}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/10] w-full object-cover"
                />
                {photo.illustrative && <p className="photo-note top-2.5 right-2.5">Representative image</p>}
              </div>
              <div className="absolute bottom-0 left-4 bg-gold px-5 py-4 text-forest-950 sm:-bottom-6 sm:left-6 sm:px-6 sm:py-5">
                <p className="text-[0.7rem] font-semibold uppercase tracking-[0.2em]">Since</p>
                <p className="font-display text-[clamp(2rem,1.6rem+1.4vw,2.8rem)] leading-none font-bold tracking-[-0.03em]">
                  {company.foundingYear}
                </p>
              </div>
            </div>
          </Reveal>
        </div>

        <ul className="mt-14 grid gap-x-8 gap-y-6 border-t border-white/15 pt-8 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {values.map(({ icon: Icon, title, text }, i) => (
            <li key={title}>
              <Reveal delay={i * 0.05}>
                <Icon className="size-6 text-gold" aria-hidden="true" strokeWidth={1.6} />
                <h3 className="mt-3 !text-[1.02rem] !text-white">{title}</h3>
                <p className="mt-1 text-[0.92rem] leading-relaxed text-white/70">{text}</p>
              </Reveal>
            </li>
          ))}
        </ul>

        <div className="mt-14 border-t border-white/15 pt-10 lg:mt-16 lg:pt-12">
          <Reveal>
            <CustomerJourney dark />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
