import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { Link } from 'react-router-dom';

type Variant = 'primary' | 'gold' | 'outline' | 'light' | 'outline-light' | 'water' | 'whatsapp' | 'ghost';
type Size = 'md' | 'lg' | 'sm';

const base =
  'group inline-flex items-center justify-center gap-2 rounded-[var(--radius-sm)] font-semibold whitespace-nowrap transition-[background-color,color,border-color,box-shadow] duration-200 ease-out disabled:cursor-not-allowed disabled:opacity-55 select-none';

const variants: Record<Variant, string> = {
  primary: 'bg-forest text-white hover:bg-forest-700',
  gold: 'bg-gold text-forest-950 hover:bg-gold-200',
  outline: 'border border-forest/25 bg-transparent text-forest hover:border-forest hover:bg-forest hover:text-white',
  light: 'bg-white text-forest hover:bg-ivory',
  'outline-light': 'border border-white/45 bg-transparent text-white hover:bg-white hover:text-forest',
  water: 'bg-water text-white hover:bg-water-700',
  whatsapp: 'bg-[#11743f] text-white hover:bg-[#0d6034]',
  ghost: 'text-forest hover:bg-forest/5',
};

const sizes: Record<Size, string> = {
  sm: 'min-h-10 px-3.5 text-sm',
  md: 'min-h-11 px-5 text-[0.94rem]',
  lg: 'min-h-12 px-6 text-[0.98rem]',
};

export const buttonClass = (variant: Variant = 'primary', size: Size = 'md', extra = '') =>
  [base, variants[variant], sizes[size], extra].filter(Boolean).join(' ');

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
}

type ButtonProps = CommonProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant, size, className, type = 'button', ...rest },
  ref,
) {
  return <button ref={ref} type={type} className={buttonClass(variant, size, className)} {...rest} />;
});

type LinkButtonProps = CommonProps & { to: string } & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>;

/** Internal links use the router, external links open safely in a new tab. */
export function LinkButton({ to, variant, size, className, ...rest }: LinkButtonProps) {
  const cls = buttonClass(variant, size, className);
  if (/^(https?:|mailto:|tel:|#)/.test(to)) {
    const external = to.startsWith('http');
    return (
      <a
        href={to}
        className={cls}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      />
    );
  }
  return <Link to={to} className={cls} {...rest} />;
}

/** Thin directional arrow that slides when its `group` parent is hovered or focused. */
export function Arrow({ className = 'size-4', diagonal = false }: { className?: string; diagonal?: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`arrow ${diagonal ? 'arrow-diag' : ''} shrink-0 ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {diagonal ? <path d="M7 17 17 7M8.5 7H17v8.5" /> : <path d="M4 12h15m-6-6 6 6-6 6" />}
    </svg>
  );
}
