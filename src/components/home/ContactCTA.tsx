import { Mail, MapPin, MessageCircle, Navigation, Phone, UserRound } from 'lucide-react';
import { Arrow, LinkButton } from '../ui/Button';
import { Reveal } from '../ui/Reveal';
import { company, fullAddress } from '../../data/company';
import { siteConfig } from '../../config/site';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

function quoteLink(product?: string) {
  return product ? `/contact?product=${encodeURIComponent(product)}#enquiry` : '/contact#enquiry';
}

function greeting(product?: string) {
  return `Hello ${company.shortName}, I would like to know more${product ? ` about ${product}` : ''}.`;
}

/**
 * Contact section.
 * - `full` (home page): a personal, two-column "Let's talk" section with the business contact and address.
 * - `compact` (inner pages): a short closing band with the same actions.
 */
export function ContactCTA({
  title,
  text,
  product,
  variant = 'compact',
}: {
  title?: string;
  text?: string;
  product?: string;
  variant?: 'full' | 'compact';
}) {
  const wa = siteConfig.whatsapp.enabled ? buildWhatsAppUrl(greeting(product)) : '';
  const mail = `mailto:${company.email}?subject=${encodeURIComponent(product ? `Enquiry – ${product}` : 'Website enquiry')}`;

  if (variant === 'compact') {
    return (
      <section aria-labelledby="cta-heading" className="section-tight">
        <div className="container-site">
          <Reveal>
            <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-forest px-6 py-10 text-white sm:px-10 md:py-12 lg:px-14">
              <div aria-hidden="true" className="absolute top-0 left-0 flex h-1 w-40">
                <span className="flex-[3] bg-gold" />
                <span className="flex-[2] bg-water" />
              </div>
              <div className="grid items-center gap-7 lg:grid-cols-[1.4fr_auto] lg:gap-12">
                <div>
                  <h2 id="cta-heading" className="!text-[clamp(1.4rem,1.2rem+0.9vw,2rem)] !text-white">
                    {title ?? 'Your next step starts with a conversation.'}
                  </h2>
                  <p className="mt-3 max-w-2xl text-white/75">
                    {text ?? 'Tell us what you have in mind. We will reply to discuss the options and arrange a site visit if it is needed.'}
                  </p>
                </div>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <LinkButton to={quoteLink(product)} variant="gold" size="lg">
                    Get a Quote <Arrow />
                  </LinkButton>
                  {wa ? (
                    <LinkButton to={wa} variant="outline-light" size="lg">
                      <MessageCircle className="size-4" aria-hidden="true" /> WhatsApp
                      <span className="sr-only"> (opens in a new tab)</span>
                    </LinkButton>
                  ) : (
                    <LinkButton to={mail} variant="outline-light" size="lg">
                      <Mail className="size-4" aria-hidden="true" /> Email us
                    </LinkButton>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="talk-heading" className="section bg-white">
      <div className="container-site grid gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
        <Reveal className="min-w-0">
          <p className="eyebrow mb-4">Let&rsquo;s talk</p>
          <h2 id="talk-heading" className="max-w-[18ch]">
            {title ?? 'Your next step starts with a conversation.'}
          </h2>
          <p className="lead mt-5 max-w-lg">
            {text ?? 'Planning a solar installation or need help with water treatment? Tell us what you have in mind.'}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <LinkButton to={quoteLink(product)} variant="primary" size="lg">
              Get a Quote <Arrow />
            </LinkButton>
            {wa && (
              <LinkButton to={wa} variant="whatsapp" size="lg">
                <MessageCircle className="size-4" aria-hidden="true" /> Contact via WhatsApp
                <span className="sr-only"> (opens in a new tab)</span>
              </LinkButton>
            )}
            <LinkButton to={mail} variant="outline" size="lg">
              <Mail className="size-4" aria-hidden="true" /> Contact via Email
            </LinkButton>
          </div>
          {!wa && <p className="mt-4 text-sm text-muted">WhatsApp enquiries will be added once the official number is confirmed.</p>}
        </Reveal>

        <Reveal delay={0.08} className="min-w-0">
          <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-ivory">
            <div className="flex min-w-0 items-center gap-4 border-b border-line p-5 sm:p-6">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-full bg-forest text-white" aria-hidden="true">
                <UserRound className="size-6" strokeWidth={1.6} />
              </span>
              <div className="min-w-0">
                <p className="font-display text-[1.15rem] font-bold break-words text-ink">{company.contactPerson}</p>
                <p className="text-[0.88rem] text-muted">Business Contact · {company.shortName}</p>
              </div>
            </div>
            <dl className="divide-y divide-line text-[0.95rem]">
              <div className="flex gap-3 px-5 py-4 sm:px-6">
                <dt>
                  <Mail className="mt-0.5 size-[1.1rem] text-forest" aria-hidden="true" />
                  <span className="sr-only">Email</span>
                </dt>
                <dd>
                  <a href={`mailto:${company.email}`} className="break-all font-medium text-forest underline-offset-4 hover:underline">
                    {company.email}
                  </a>
                </dd>
              </div>
              {siteConfig.phone.enabled && (
                <div className="flex gap-3 px-5 py-4 sm:px-6">
                  <dt>
                    <Phone className="mt-0.5 size-[1.1rem] text-forest" aria-hidden="true" />
                    <span className="sr-only">Phone</span>
                  </dt>
                  <dd>
                    <a href={siteConfig.phone.href} className="font-medium text-forest underline-offset-4 hover:underline">
                      {siteConfig.phone.display}
                    </a>
                  </dd>
                </div>
              )}
              <div className="flex gap-3 px-5 py-4 sm:px-6">
                <dt>
                  <MapPin className="mt-0.5 size-[1.1rem] text-forest" aria-hidden="true" />
                  <span className="sr-only">Address</span>
                </dt>
                <dd>
                  <address className="not-italic text-ink/85">
                    {fullAddress.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </address>
                  <a
                    href={company.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group arrow-link mt-3 text-[0.92rem] text-water-700"
                  >
                    <Navigation className="size-4" aria-hidden="true" /> Get Directions
                    <span className="sr-only"> (opens Google Maps in a new tab)</span>
                  </a>
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
