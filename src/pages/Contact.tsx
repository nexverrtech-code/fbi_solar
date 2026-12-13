import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Mail, MapPin, Navigation, Phone, UserRound, MessageCircle, Map as MapIcon } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { PageBanner } from '../components/ui/PageBanner';
import { Button } from '../components/ui/Button';
import { EnquiryForm } from '../components/forms/EnquiryForm';
import { company, fullAddress } from '../data/company';
import { siteConfig } from '../config/site';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { getSeo } from '../data/seo';

/** Key-free Google Maps embed, loaded only when the visitor asks for it. */
function MapEmbed() {
  const [show, setShow] = useState(false);
  const src = `https://www.google.com/maps?q=${encodeURIComponent(company.mapsEmbedQuery)}&output=embed`;
  if (!siteConfig.features.embeddedMap) return null;
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-line bg-white">
      {show ? (
        <iframe
          title={`Map showing the location of ${company.shortName} in Thindal, Erode`}
          src={src}
          className="aspect-[16/10] w-full border-0"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"
        />
      ) : (
        <div className="flex flex-col items-start gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-3 text-[0.9rem] text-muted">
            <MapIcon className="size-5 shrink-0 text-forest" aria-hidden="true" />
            The map loads from Google only when you choose to view it.
          </p>
          <Button variant="outline" size="sm" onClick={() => setShow(true)}>
            Show map
          </Button>
        </div>
      )}
    </div>
  );
}

function Row({ icon: Icon, label, children }: { icon: LucideIcon; label: string; children: ReactNode }) {
  return (
    <div className="relative min-w-0 border-b border-line py-4 pl-9 last:border-b-0">
      <dt className="text-[0.75rem] font-semibold uppercase tracking-[0.14em] text-muted">
        <Icon className="absolute top-[1.05rem] left-0 size-5 text-forest" aria-hidden="true" strokeWidth={1.7} />
        {label}
      </dt>
      <dd className="mt-1 text-[0.98rem]">{children}</dd>
    </div>
  );
}

export default function Contact() {
  const seo = getSeo('/contact');
  const [params] = useSearchParams();
  const [product, setProduct] = useState('');

  // Product pre-fill is read after hydration so the static HTML stays identical for every visitor.
  useEffect(() => {
    setProduct(params.get('product') ?? '');
  }, [params]);

  const link = 'font-medium text-forest underline-offset-4 hover:underline';

  return (
    <>
      <PageBanner
        crumbs={seo.breadcrumbs}
        eyebrow="Contact Us"
        title="Tell us what you have in mind."
        intro="Ask a question, request a quotation or plan a site visit. Send your enquiry through WhatsApp or email."
      />

      <section className="section-tight bg-white">
        <div className="container-site grid gap-10 lg:grid-cols-[1fr_1.45fr] lg:gap-14">
          <div className="space-y-6">
            <div>
              <h2 className="!text-[1.35rem]">{company.shortName}</h2>
              <p className="mt-1 text-[0.9rem] text-muted">{company.name}</p>
              <dl className="mt-4 border-t-2 border-forest">
                <Row icon={UserRound} label="Business contact">
                  {company.contactPerson}
                </Row>
                <Row icon={MapPin} label="Address">
                  <address className="not-italic">
                    {fullAddress.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </Row>
                <Row icon={Mail} label="Email">
                  <a href={`mailto:${company.email}`} className={`break-all ${link}`}>
                    {company.email}
                  </a>
                </Row>
                {siteConfig.phone.enabled && (
                  <Row icon={Phone} label="Phone">
                    <a href={siteConfig.phone.href} className={link}>
                      {siteConfig.phone.display}
                    </a>
                  </Row>
                )}
                {siteConfig.whatsapp.enabled && (
                  <Row icon={MessageCircle} label="WhatsApp">
                    <a href={buildWhatsAppUrl(`Hello ${company.shortName}, I have an enquiry.`)} target="_blank" rel="noopener noreferrer" className={link}>
                      Chat with us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </Row>
                )}
                <Row icon={Navigation} label="Directions">
                  <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className={link}>
                    Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Row>
              </dl>
            </div>
            <MapEmbed />
          </div>

          <div id="enquiry" className="scroll-mt-20 rounded-[var(--radius-md)] border border-line bg-ivory/50 p-5 sm:p-8">
            <p className="eyebrow mb-3">Enquiry form</p>
            <h2 className="!text-[1.6rem]">Send an enquiry</h2>
            <p className="mt-2 mb-7 text-[0.94rem] text-muted">Fields marked * are required. We use these details only to reply to you.</p>
            <EnquiryForm defaultProduct={product} />
          </div>
        </div>
      </section>
    </>
  );
}
