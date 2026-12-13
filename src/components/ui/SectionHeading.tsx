import type { ReactNode } from 'react';

type Tone = 'forest' | 'solar' | 'water' | 'light';

const eyebrowTone: Record<Tone, string> = {
  forest: '',
  solar: 'eyebrow-solar',
  water: 'eyebrow-water',
  light: 'eyebrow-light',
};

/** Editorial section heading: short labelled eyebrow, heading and optional intro / action. */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  tone = 'forest',
  align = 'left',
  id,
  as: Tag = 'h2',
  action,
  className = '',
}: {
  eyebrow?: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: Tone;
  align?: 'left' | 'center';
  id?: string;
  as?: 'h1' | 'h2';
  action?: ReactNode;
  className?: string;
}) {
  const centered = align === 'center';
  return (
    <div
      className={`mb-9 flex flex-col gap-5 md:mb-11 ${action ? 'md:flex-row md:items-end md:justify-between' : ''} ${
        centered ? 'items-center text-center' : ''
      } ${className}`}
    >
      <div className={`max-w-2xl ${centered ? 'mx-auto' : ''}`}>
        {eyebrow && <p className={`eyebrow mb-4 ${eyebrowTone[tone]}`}>{eyebrow}</p>}
        <Tag id={id} className={tone === 'light' ? '!text-white' : ''}>
          {title}
        </Tag>
        {intro && <p className={`lead mt-4 ${tone === 'light' ? '!text-white/75' : ''}`}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
