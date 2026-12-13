import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { PageBanner } from '../components/ui/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';
import { ProcessSteps } from '../components/ui/ProcessSteps';
import { Accordion } from '../components/ui/Accordion';
import { Arrow, LinkButton } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ContactCTA } from '../components/home/ContactCTA';
import { categoryFaqs, productPath, productsByCategory } from '../data/products';
import { getSeo } from '../data/seo';
import type { CategoryId, SiteImage } from '../types';

export interface CategoryContent {
  category: CategoryId;
  eyebrow: string;
  title: string;
  intro: string;
  image: SiteImage;
  listTitle: string;
  listIntro: string;
  benefitsEyebrow: string;
  benefitsTitle: string;
  benefitsIntro: string;
  benefits: { icon: LucideIcon; title: string; text: string }[];
  note?: string;
  processTitle: string;
  processIntro: string;
  process: { title: string; text: string }[];
  ctaTitle: string;
  ctaText: string;
}

/** Shared template for the Solar Solutions and Water Solutions pages. */
export function CategoryPage({ c }: { c: CategoryContent }) {
  const seo = getSeo(`/${c.category}`);
  const water = c.category === 'water';
  const tone = water ? 'water' : 'solar';
  const items = productsByCategory(c.category);
  const faqs = categoryFaqs(c.category);

  return (
    <>
      <PageBanner crumbs={seo.breadcrumbs} eyebrow={c.eyebrow} title={c.title} intro={c.intro} tone={tone} image={c.image}>
        <LinkButton to="/contact#enquiry" variant={water ? 'water' : 'primary'} size="lg">
          Get a Quote <Arrow />
        </LinkButton>
        <LinkButton to="#solutions" variant="outline" size="lg">
          View the options
        </LinkButton>
      </PageBanner>

      {/* Products as editorial rows rather than a card grid. */}
      <section id="solutions" aria-labelledby="list-heading" className="section scroll-mt-16 bg-white">
        <div className="container-site">
          <SectionHeading id="list-heading" eyebrow="What we offer" tone={tone} title={c.listTitle} intro={c.listIntro} />
          <ol className="border-t border-line">
            {items.map((p, i) => (
              <li key={p.slug} className="border-b border-line">
                <Reveal delay={i * 0.04}>
                  <article className="group relative grid gap-5 py-6 sm:grid-cols-[13rem_1fr] sm:items-center md:grid-cols-[16rem_1fr_auto] md:gap-8 md:py-7">
                    <div className="relative overflow-hidden rounded-[var(--radius-sm)] bg-ivory-200">
                      <img
                        src={p.image.src.replace('-1280.', '-640.')}
                        alt={p.image.alt}
                        width={640}
                        height={480}
                        loading="lazy"
                        decoding="async"
                        className="zoom-img aspect-[16/10] w-full object-cover sm:aspect-[4/3]"
                      />
                    </div>
                    <div>
                      <p className={`font-display text-[0.8rem] font-semibold ${water ? 'text-water-700' : 'text-gold-700'}`}>
                        {String(i + 1).padStart(2, '0')}
                      </p>
                      <h3 className="mt-1 !text-[clamp(1.15rem,1.08rem+0.35vw,1.4rem)]">
                        <Link to={productPath(p)} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
                          {p.name}
                        </Link>
                      </h3>
                      <p className="mt-2 max-w-2xl text-[0.95rem] leading-relaxed text-muted">{p.summary}</p>
                      <p className="mt-3 text-[0.84rem] text-ink/70">
                        <span className="font-semibold text-ink/85">Used in: </span>
                        {p.applications.slice(0, 3).join(' · ')}
                      </p>
                    </div>
                    <span
                      aria-hidden="true"
                      className={`hidden size-11 items-center justify-center rounded-full border transition-colors md:inline-flex ${
                        water
                          ? 'border-water/40 text-water-700 group-hover:border-water group-hover:bg-water group-hover:text-white'
                          : 'border-gold/50 text-gold-700 group-hover:border-gold group-hover:bg-gold group-hover:text-forest-950'
                      }`}
                    >
                      <Arrow />
                    </span>
                    {/* Keyboard focus ring for the whole row. */}
                    <span aria-hidden="true" className="pointer-events-none absolute -inset-x-2 inset-y-2 hidden rounded-[var(--radius-sm)] ring-2 ring-water group-has-[a:focus-visible]:block" />
                  </article>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="benefits-heading" className="section">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
          <div>
            <SectionHeading id="benefits-heading" eyebrow={c.benefitsEyebrow} tone={tone} title={c.benefitsTitle} intro={c.benefitsIntro} className="!mb-0" />
            {c.note && (
              <p className="mt-6 flex max-w-md gap-2.5 text-[0.88rem] leading-relaxed text-muted">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                {c.note}
              </p>
            )}
          </div>
          <ul className="grid gap-x-10 gap-y-7 border-t border-line pt-8 sm:grid-cols-2 lg:border-t-0 lg:pt-2">
            {c.benefits.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.05}>
                  <Icon className={`size-6 ${water ? 'text-water-700' : 'text-gold-700'}`} aria-hidden="true" strokeWidth={1.6} />
                  <h3 className="mt-3 !text-[1.05rem]">{title}</h3>
                  <p className="mt-1 text-[0.94rem] leading-relaxed text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="process-heading" className="section bg-white">
        <div className="container-site">
          <SectionHeading id="process-heading" eyebrow="How it works" tone={tone} title={c.processTitle} intro={c.processIntro} />
          <Reveal>
            <ProcessSteps steps={c.process} tone={tone} />
          </Reveal>
        </div>
      </section>

      {faqs.length > 0 && (
        <section aria-labelledby="faq-heading" className="section">
          <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
            <SectionHeading
              id="faq-heading"
              eyebrow="Questions"
              tone={tone}
              title="Common questions"
              intro="More answers are on each product page. Anything else, just ask."
              className="!mb-0"
            />
            <Accordion items={faqs} tone={water ? 'water' : 'gold'} />
          </div>
        </section>
      )}

      <ContactCTA title={c.ctaTitle} text={c.ctaText} />
    </>
  );
}
