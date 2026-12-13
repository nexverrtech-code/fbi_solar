import { Mail, MapPin, Phone, MessageCircle, Clock3 } from 'lucide-react';
import { PageBanner } from '../components/ui/PageBanner';
import { SectionHeading } from '../components/ui/SectionHeading';
import { Accordion } from '../components/ui/Accordion';
import { Arrow, LinkButton } from '../components/ui/Button';
import { Reveal } from '../components/ui/Reveal';
import { ServiceForm } from '../components/forms/ServiceForm';
import { serviceCategories } from '../data/services';
import { supportFaqs } from '../data/faqs';
import { company } from '../data/company';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getSeo } from '../data/seo';
import { images } from '../data/images';

const tone = { solar: 'text-gold-700', water: 'text-water-700', general: 'text-forest' } as const;
const label = { solar: 'Solar', water: 'Water', general: 'General' } as const;

export default function Support() {
  const seo = getSeo('/support');
  return (
    <>
      <PageBanner
        crumbs={seo.breadcrumbs}
        image={images.commercialRo}
        eyebrow="Service & Support"
        title="Help for your solar and water systems."
        intro="Installation help, maintenance and repairs for solar systems, solar water heaters and RO purifiers in Erode and nearby areas."
      >
        <LinkButton to="#service-request" variant="primary" size="lg">
          Request a service <Arrow />
        </LinkButton>
      </PageBanner>

      <section aria-labelledby="services-heading" className="section bg-white">
        <div className="container-site">
          <SectionHeading
            id="services-heading"
            eyebrow="What we can help with"
            title="Service categories"
            intro="Pick the closest match in the form below. Not sure? Choose a general technical enquiry and describe the problem."
          />
          <ul className="grid gap-px overflow-hidden rounded-[var(--radius-md)] border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
            {serviceCategories.map(({ id, title, text, icon: Icon, category }, i) => (
              <li key={id} className="bg-white">
                <Reveal delay={i * 0.04} className="h-full">
                  <div className="flex h-full gap-4 p-5 sm:p-6">
                    <Icon className={`mt-0.5 size-6 shrink-0 ${tone[category]}`} aria-hidden="true" strokeWidth={1.6} />
                    <div>
                      <p className={`text-[0.7rem] font-semibold uppercase tracking-[0.18em] ${tone[category]}`}>{label[category]}</p>
                      <h3 className="mt-1 !text-[1.04rem] first-letter:uppercase">{title}</h3>
                      <p className="mt-1.5 text-[0.93rem] leading-relaxed text-muted">{text}</p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="service-request" aria-labelledby="request-heading" className="section scroll-mt-16">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.7fr] lg:gap-16">
          <div>
            <SectionHeading
              id="request-heading"
              eyebrow="Service request"
              title="Request a service visit"
              intro="Fill in the form and send it through WhatsApp or email. We will contact you to confirm the visit."
              className="!mb-8"
            />
            <ul className="space-y-4 border-t border-line pt-6 text-[0.96rem]">
              <li className="flex gap-3">
                <MapPin className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                <span>
                  {company.address.locality}, {company.address.city} – {company.address.postalCode}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="break-all font-medium text-forest underline-offset-4 hover:underline">
                  {company.email}
                </a>
              </li>
              {siteConfig.phone.enabled && (
                <li className="flex gap-3">
                  <Phone className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <a href={siteConfig.phone.href} className="font-medium text-forest underline-offset-4 hover:underline">
                    {siteConfig.phone.display}
                  </a>
                </li>
              )}
              {siteConfig.whatsapp.enabled && (
                <li className="flex gap-3">
                  <MessageCircle className="mt-1 size-5 shrink-0 text-forest" aria-hidden="true" />
                  <a
                    href={buildWhatsAppUrl(`Hello ${company.shortName}, I need service support.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-forest underline-offset-4 hover:underline"
                  >
                    Chat on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              )}
              <li className="flex gap-3 text-muted">
                <Clock3 className="mt-1 size-5 shrink-0" aria-hidden="true" />
                <span>Include your location and the product brand or model so we can plan the visit.</span>
              </li>
            </ul>
          </div>
          <div className="rounded-[var(--radius-md)] border border-line bg-white p-5 sm:p-8">
            <ServiceForm />
          </div>
        </div>
      </section>

      <section aria-labelledby="support-faq-heading" className="section bg-white">
        <div className="container-site grid gap-8 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <SectionHeading id="support-faq-heading" eyebrow="FAQs" title="Service questions" intro="Quick answers about service requests." className="!mb-0" />
          <Accordion items={supportFaqs} />
        </div>
      </section>
    </>
  );
}
