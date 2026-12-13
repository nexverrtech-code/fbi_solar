import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, Navigation } from 'lucide-react';
import { company, fullAddress } from '../../data/company';
import { productsByCategory, productPath } from '../../data/products';
import { footerQuickLinks, legalLinks } from '../../data/navigation';
import { siteConfig } from '../../config/site';
import { Logo } from '../ui/Logo';

function FooterList({ title, links, accent }: { title: string; links: { label: string; to: string }[]; accent: string }) {
  return (
    <div>
      <h2 className="flex items-center gap-2 !font-sans !text-[0.72rem] !font-semibold uppercase !tracking-[0.2em] !text-white/60">
        <span aria-hidden="true" className={`h-px w-4 ${accent}`} />
        {title}
      </h2>
      <ul className="mt-3">
        {links.map((l) => (
          <li key={l.to}>
            <Link to={l.to} className="inline-flex min-h-9 items-center text-[0.93rem] text-white/80 underline-offset-4 transition-colors hover:text-white hover:underline">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Footer() {
  const year = new Date().getFullYear();
  const solar = productsByCategory('solar').map((p) => ({ label: p.shortName, to: productPath(p) }));
  const water = productsByCategory('water').map((p) => ({ label: p.shortName, to: productPath(p) }));

  return (
    <footer className="bg-forest-950 text-white">
      {/* Two-tone rule: solar and water. */}
      <div aria-hidden="true" className="flex h-1">
        <span className="flex-[3] bg-gold" />
        <span className="flex-[2] bg-water" />
      </div>
      <div className="container-site grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-8 lg:py-14">
        <div className="lg:col-span-4">
          <Link to="/" className="inline-block rounded-md">
            <Logo light />
            <span className="sr-only">, home page</span>
          </Link>
          <p className="mt-5 max-w-sm text-[0.93rem] leading-relaxed text-white/70">{company.shortIntro}</p>
          <address className="mt-6 space-y-2.5 text-[0.93rem] not-italic text-white/80">
            <p className="flex gap-3">
              <MapPin className="mt-1 size-4 shrink-0 text-gold" aria-hidden="true" />
              <span>{fullAddress.join(', ')}</span>
            </p>
            <p className="flex items-center gap-3">
              <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="break-all hover:text-white hover:underline">
                {company.email}
              </a>
            </p>
            {siteConfig.phone.enabled && (
              <p className="flex items-center gap-3">
                <Phone className="size-4 shrink-0 text-gold" aria-hidden="true" />
                <a href={siteConfig.phone.href} className="hover:text-white hover:underline">
                  {siteConfig.phone.display}
                </a>
              </p>
            )}
            <p className="flex items-center gap-3">
              <Navigation className="size-4 shrink-0 text-gold" aria-hidden="true" />
              <a href={company.mapsUrl} target="_blank" rel="noopener noreferrer" className="hover:text-white hover:underline">
                Get directions<span className="sr-only"> (opens Google Maps in a new tab)</span>
              </a>
            </p>
          </address>
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-1 lg:col-span-8 lg:pl-10">
          <FooterList title="Company" links={footerQuickLinks} accent="bg-white/60" />
          <FooterList title="Solar" links={solar} accent="bg-gold" />
          <FooterList title="Water" links={water} accent="bg-water" />
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-4 text-[0.84rem] text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. Established {company.foundingYear}, Erode.
          </p>
          <ul className="flex gap-5">
            {legalLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="inline-flex min-h-9 items-center hover:text-white hover:underline">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
