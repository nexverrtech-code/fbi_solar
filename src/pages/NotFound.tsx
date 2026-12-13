import { Home, Sun, Droplets, PhoneCall } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Arrow, LinkButton } from '../components/ui/Button';

const links = [
  { to: '/solar', label: 'Solar Solutions', icon: Sun, tone: 'text-gold-700' },
  { to: '/water', label: 'Water Solutions', icon: Droplets, tone: 'text-water-700' },
  { to: '/contact', label: 'Contact Us', icon: PhoneCall, tone: 'text-forest' },
];

export default function NotFound() {
  return (
    <section className="section bg-ivory">
      <div className="container-site max-w-3xl">
        <p className="eyebrow mb-4">Error 404</p>
        <h1>This page could not be found.</h1>
        <p className="lead mt-4 max-w-xl">
          The link may be outdated or the address may have a typing mistake. Go back to the home page or try one of these pages.
        </p>
        <div className="mt-8">
          <LinkButton to="/" size="lg">
            <Home className="size-4" aria-hidden="true" /> Back to home
          </LinkButton>
        </div>
        <ul className="mt-10 border-t border-line">
          {links.map(({ to, label, icon: Icon, tone }) => (
            <li key={to} className="border-b border-line">
              <Link to={to} className="group flex min-h-14 items-center justify-between gap-4 font-semibold text-ink hover:text-forest">
                <span className="flex items-center gap-3">
                  <Icon className={`size-5 ${tone}`} aria-hidden="true" strokeWidth={1.7} /> {label}
                </span>
                <Arrow />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
