import type { ReactNode } from 'react';
import { Breadcrumb } from './Breadcrumb';
import type { Crumb } from '../../data/seo';
import type { SiteImage } from '../../types';

type Tone = 'forest' | 'water' | 'solar';

const toneClass: Record<Tone, { eyebrow: string; bar: string }> = {
  forest: { eyebrow: '', bar: 'bg-forest' },
  solar: { eyebrow: 'eyebrow-solar', bar: 'bg-gold' },
  water: { eyebrow: 'eyebrow-water', bar: 'bg-water' },
};

/**
 * Compact page introduction. Text sits on ivory on the left; when a photo is given
 * it is framed on the right as an architectural crop (stacked below on mobile).
 */
export function PageBanner({
  crumbs,
  eyebrow,
  title,
  intro,
  tone = 'forest',
  image,
  children,
}: {
  crumbs: Crumb[];
  eyebrow?: string;
  title: string;
  intro?: ReactNode;
  tone?: Tone;
  image?: SiteImage;
  children?: ReactNode;
}) {
  const t = toneClass[tone];
  return (
    <section className="border-b border-line bg-ivory">
      <div
        className={`container-site grid gap-8 pt-6 pb-10 md:pt-8 md:pb-14 ${
          image ? 'lg:grid-cols-[1.05fr_1fr] lg:items-end lg:gap-14' : ''
        }`}
      >
        <div className="animate-fade-up">
          <Breadcrumb items={crumbs} />
          {eyebrow && <p className={`eyebrow mt-8 mb-4 ${t.eyebrow}`}>{eyebrow}</p>}
          <h1 className={`max-w-[20ch] ${eyebrow ? '' : 'mt-8'}`}>{title}</h1>
          {intro && <p className="lead mt-5 max-w-xl">{intro}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">{children}</div>}
        </div>
        {image && (
          <div className="relative">
            <span aria-hidden="true" className={`absolute -top-3 left-0 h-1 w-20 ${t.bar}`} />
            <div className="relative overflow-hidden rounded-[var(--radius-md)] bg-ivory-200">
              <img
                src={image.src}
                srcSet={image.srcSet}
                sizes="(min-width: 1024px) 45vw, 100vw"
                alt={image.alt}
                width={image.width}
                height={image.height}
                fetchPriority="high"
                decoding="sync"
                className="animate-photo aspect-[16/10] w-full object-cover lg:aspect-[5/4] xl:aspect-[4/3]"
              />
              {image.illustrative && <p className="photo-note right-2.5 bottom-2.5">Representative image</p>}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
