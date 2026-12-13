import { Link } from 'react-router-dom';
import type { Product } from '../../types';
import { productPath, categoryMeta } from '../../data/products';
import { Arrow } from './Button';

/** Compact editorial link card (photo, category, name, one line) used for related solutions. */
export function ProductCard({ product, headingLevel = 'h3' }: { product: Product; headingLevel?: 'h2' | 'h3' }) {
  const Heading = headingLevel;
  const water = product.category === 'water';
  return (
    <article className="group relative flex h-full flex-col">
      <div className="relative overflow-hidden rounded-[var(--radius-sm)] bg-ivory-200">
        <img
          src={product.image.src.replace('-1280.', '-640.')}
          alt=""
          width={640}
          height={480}
          loading="lazy"
          decoding="async"
          className="zoom-img aspect-[16/10] w-full object-cover"
        />
        <span aria-hidden="true" className={`absolute top-0 left-0 h-1 w-14 ${water ? 'bg-water' : 'bg-gold'}`} />
      </div>
      <p className={`mt-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] ${water ? 'text-water-700' : 'text-gold-700'}`}>
        {categoryMeta[product.category].label}
      </p>
      <Heading className="mt-1 !text-[1.08rem]">
        <Link to={productPath(product)} className="after:absolute after:inset-0 after:content-['']">
          {product.shortName}
        </Link>
      </Heading>
      <p className="mt-1.5 line-clamp-2 text-[0.9rem] leading-relaxed text-muted">{product.summary}</p>
      <span className="mt-3 inline-flex items-center gap-2 text-[0.88rem] font-semibold text-forest" aria-hidden="true">
        View details <Arrow />
      </span>
    </article>
  );
}
