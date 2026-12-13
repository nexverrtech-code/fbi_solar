import { Handshake, MessagesSquare, Ruler, Wrench } from 'lucide-react';
import { PageBanner } from '../components/ui/PageBanner';
import { Reveal } from '../components/ui/Reveal';
import { ContactCTA } from '../components/home/ContactCTA';
import { getSeo } from '../data/seo';
import { company, fullAddress } from '../data/company';
import { images } from '../data/images';

const values = [
  { icon: Ruler, title: 'Suitable, not oversized', text: 'We recommend what fits your requirement and budget, and explain why.' },
  { icon: MessagesSquare, title: 'Plain explanations', text: 'Options, quotations and maintenance, explained in simple terms.' },
  { icon: Wrench, title: 'Careful installation', text: 'Proper mounting, wiring and plumbing, done neatly and safely.' },
  { icon: Handshake, title: 'Support after the sale', text: 'We stay reachable for service, maintenance and questions.' },
];

export default function About() {
  const seo = getSeo('/about');
  return (
    <>
      <PageBanner
        crumbs={seo.breadcrumbs}
        image={images.residential}
        eyebrow={`Since ${company.foundingYear}`}
        title="A local company for energy and water."
        intro={`${company.name} works from Thindal, Erode, helping homes, businesses and industries with solar and water treatment.`}
      />

      {/* Story + company facts */}
      <section aria-labelledby="story-heading" className="section bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
          <Reveal>
            <p className="eyebrow mb-4">Our story</p>
            <h2 id="story-heading">Started in Erode, still close to our customers.</h2>
            <div className="mt-6 max-w-2xl space-y-4 text-[1.03rem] leading-relaxed text-ink/85">
              <p>
                We started in {company.foundingYear} with a simple aim: help people in and around Erode find energy and water
                systems that actually suit their homes and businesses.
              </p>
              <p>
                Our work covers two areas. On the solar side, rooftop systems for homes and businesses, solar power plants and
                solar water heaters. On the water side, RO purifiers, commercial RO systems, and equipment for sewage and effluent
                treatment plants.
              </p>
              <p>
                Most customers come to us with one question: what will work for my site? We try to answer it honestly, after
                looking at the site and the need.
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <dl className="border-t-2 border-forest">
              {[
                ['Business', company.name],
                ['Established', String(company.foundingYear)],
                ['Business contact', company.contactPerson],
                ['Location', fullAddress.slice(0, 3).join(', ')],
                ['Areas of work', 'Solar energy and water treatment'],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[9.5rem_1fr]">
                  <dt className="text-[0.84rem] font-semibold uppercase tracking-[0.08em] text-muted">{k}</dt>
                  <dd className="text-[0.97rem] font-medium text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Mission, vision and values */}
      <section aria-labelledby="purpose-heading" className="section">
        <div className="container-site">
          <p className="eyebrow mb-4">Purpose</p>
          <h2 id="purpose-heading" className="max-w-2xl">
            What we work towards.
          </h2>
          <div className="mt-9 grid gap-8 md:grid-cols-2 md:gap-12">
            <Reveal>
              <div className="border-l-2 border-gold pl-6">
                <h3 className="!text-[1.15rem]">Our mission</h3>
                <p className="mt-2 text-[1.02rem] leading-relaxed text-ink/80">
                  To help households and businesses in our region use solar energy and treated water with confidence, by
                  recommending suitable products, installing them well and supporting them afterwards.
                </p>
              </div>
            </Reveal>
            <Reveal delay={0.06}>
              <div className="border-l-2 border-water pl-6">
                <h3 className="!text-[1.15rem]">Our vision</h3>
                <p className="mt-2 text-[1.02rem] leading-relaxed text-ink/80">
                  To be a dependable local name for renewable energy and water solutions in Erode, known for practical advice and
                  service that customers can rely on.
                </p>
              </div>
            </Reveal>
          </div>

          <h3 className="mt-14 !text-[1.15rem]" id="values-heading">
            How we work
          </h3>
          <ul aria-labelledby="values-heading" className="mt-5 grid gap-x-8 gap-y-6 border-t border-line pt-6 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(({ icon: Icon, title, text }, i) => (
              <li key={title}>
                <Reveal delay={i * 0.05}>
                  <Icon className="size-6 text-forest" aria-hidden="true" strokeWidth={1.6} />
                  <h4 className="mt-3 text-[1rem] font-semibold">{title}</h4>
                  <p className="mt-1 text-[0.93rem] leading-relaxed text-muted">{text}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <ContactCTA title="Have a requirement in mind?" text="Tell us about it. We will suggest a suitable option and share a clear quotation." />
    </>
  );
}
