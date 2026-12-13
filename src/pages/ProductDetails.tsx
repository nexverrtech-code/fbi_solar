import { lazy, Suspense, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Check, Info, MessageSquareText } from 'lucide-react';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Arrow, Button } from '../components/ui/Button';
import { Picture } from '../components/ui/Picture';
import { Accordion } from '../components/ui/Accordion';
import { ProductCard } from '../components/ui/ProductCard';
import { Modal } from '../components/ui/Modal';
import { Reveal } from '../components/ui/Reveal';
import { Tabs } from '../components/ui/Tabs';
import { ContactCTA } from '../components/home/ContactCTA';
import { getProduct, publishedProducts, categoryMeta } from '../data/products';
import { getSeo } from '../data/seo';
import NotFound from './NotFound';

const EnquiryForm = lazy(() => import('../components/forms/EnquiryForm').then((mod) => ({ default: mod.EnquiryForm })));

/** Reusable brochure-style template for every product / service page. */
export default function ProductDetails() {
  const { pathname } = useLocation();
  const [, category = '', slug = ''] = pathname.split('/');
  const product = getProduct(category, slug);
  const [enquireOpen, setEnquireOpen] = useState(false);

  if (!product) return <NotFound />;

  const seo = getSeo(pathname);
  const water = product.category === 'water';
  const tone = water ? 'water' : 'solar';
  const meta = categoryMeta[product.category];
  const accentText = water ? 'text-water-700' : 'text-gold-700';
  const related = product.related
    .map((s) => publishedProducts.find((p) => p.slug === s))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      content: (
        <>
          <h2 className="!text-[1.5rem]">Overview</h2>
          <div className="mt-4 max-w-2xl space-y-4 text-[1.02rem] leading-relaxed text-ink/85">
            {product.overview.map((para) => (
              <p key={para.slice(0, 32)}>{para}</p>
            ))}
          </div>
        </>
      ),
    },
    {
      id: 'benefits',
      label: 'Benefits',
      content: (
        <>
          <h2 className="!text-[1.5rem]">Benefits</h2>
          <ul className="mt-5 grid gap-x-10 gap-y-6 sm:grid-cols-2">
            {product.benefits.map((b) => (
              <li key={b.title} className="border-t border-line pt-4">
                <h3 className="flex items-center gap-2 !text-[1.02rem]">
                  <Check className={`size-4 shrink-0 ${accentText}`} aria-hidden="true" strokeWidth={2.4} />
                  {b.title}
                </h3>
                <p className="mt-1.5 text-[0.95rem] leading-relaxed text-muted">{b.text}</p>
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: 'applications',
      label: 'Applications',
      content: (
        <>
          <h2 className="!text-[1.5rem]">Where it is used</h2>
          <ul className="mt-5 grid gap-px overflow-hidden rounded-[var(--radius-sm)] border border-line bg-line sm:grid-cols-2">
            {product.applications.map((a, i) => (
              <li key={a} className="flex items-center gap-3 bg-white px-4 py-3.5 text-[0.97rem]">
                <span className={`font-display text-[0.78rem] font-semibold ${accentText}`}>{String(i + 1).padStart(2, '0')}</span>
                {a}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      id: 'faqs',
      label: 'FAQs',
      content: (
        <>
          <h2 className="mb-5 !text-[1.5rem]">Frequently asked questions</h2>
          <Accordion items={product.faqs} tone={water ? 'water' : 'gold'} />
        </>
      ),
    },
  ];

  return (
    <>
      {/* Header: photo left, information right (stacked on mobile). */}
      <section className="border-b border-line bg-ivory">
        <div className="container-site pt-6 pb-10 md:pt-8 md:pb-14">
          <Breadcrumb items={seo.breadcrumbs} />
          <div className="mt-6 grid gap-8 lg:mt-8 lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-14">
            <div className="relative">
              <span aria-hidden="true" className={`absolute -top-3 left-0 h-1 w-20 ${water ? 'bg-water' : 'bg-gold'}`} />
              <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-ivory-200">
                <Picture image={product.image} priority className="animate-photo aspect-[4/3] w-full object-cover" />
                {product.image.illustrative && <p className="photo-note right-2.5 bottom-2.5">Representative image</p>}
              </div>
            </div>
            <div className="animate-fade-up">
              <p className={`eyebrow mb-4 ${water ? 'eyebrow-water' : 'eyebrow-solar'}`}>{meta.label}</p>
              <h1 className="!text-[clamp(1.9rem,1.5rem+1.6vw,2.9rem)]">{product.name}</h1>
              <p className="lead mt-4">{product.intro}</p>

              <h2 className="sr-only">Applications</h2>
              <ul className="mt-6 flex flex-wrap gap-2">
                {product.applications.map((a) => (
                  <li key={a} className="rounded-[var(--radius-sm)] border border-line-strong bg-white px-3 py-1.5 text-[0.84rem] font-medium text-ink/85">
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button size="lg" variant={water ? 'water' : 'primary'} onClick={() => setEnquireOpen(true)} aria-haspopup="dialog">
                  <MessageSquareText className="size-5" aria-hidden="true" /> Enquire Now
                </Button>
                <Link to={meta.path} className="group arrow-link min-h-11 px-2 text-[0.95rem] text-forest">
                  All {meta.title.toLowerCase()} <Arrow />
                </Link>
              </div>
              <p className="mt-5 flex gap-2 text-[0.85rem] text-muted">
                <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                Specifications, brands and pricing depend on your site and are shared with your quotation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Details in accessible tabs. */}
      <section aria-label={`${product.shortName} details`} className="section bg-white">
        <div className="container-site">
          <Tabs items={tabs} label={`${product.shortName} information`} tone={tone} />
        </div>
      </section>

      {related.length > 0 && (
        <section aria-labelledby="related-heading" className="section">
          <div className="container-site">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">Explore more</p>
                <h2 id="related-heading" className="!text-[clamp(1.4rem,1.25rem+0.6vw,1.8rem)]">
                  Related solutions
                </h2>
              </div>
            </div>
            <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <li key={p.slug}>
                  <Reveal delay={i * 0.05} className="h-full">
                    <ProductCard product={p} />
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <ContactCTA product={product.shortName} title={`Interested in ${product.shortName}?`} />

      <Modal
        open={enquireOpen}
        onClose={() => setEnquireOpen(false)}
        title={`Enquire about ${product.shortName}`}
        description="Fill in your details. We will open WhatsApp or your email app with the message ready to send."
      >
        <Suspense fallback={<p className="py-10 text-center text-muted">Loading form…</p>}>
          <EnquiryForm defaultProduct={product.shortName} idPrefix="modal" />
        </Suspense>
      </Modal>
    </>
  );
}
