type Tone = 'forest' | 'solar' | 'water';

const dot: Record<Tone, string> = {
  forest: 'bg-forest text-white',
  solar: 'bg-gold text-forest-950',
  water: 'bg-water text-white',
};

/**
 * Connected numbered timeline: horizontal with a joining line from `md` up,
 * a vertical rail on small screens. Used for the home customer journey and category processes.
 */
export function ProcessSteps({
  steps,
  tone = 'forest',
  dark = false,
}: {
  steps: { title: string; text: string }[];
  tone?: Tone;
  dark?: boolean;
}) {
  const cols = steps.length >= 5 ? 'md:grid-cols-5' : steps.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-4';
  const line = dark ? 'bg-white/20' : 'bg-line-strong';
  const ring = dark ? 'ring-forest' : 'ring-white';
  return (
    <ol className={`relative grid md:gap-6 ${cols}`}>
      <span aria-hidden="true" className={`absolute top-[1.1rem] right-[10%] left-[1.1rem] hidden h-px md:block ${line}`} />
      {steps.map((s, i) => (
        <li key={s.title} className="relative flex gap-4 pb-7 last:pb-0 md:block md:pb-0">
          {i < steps.length - 1 && <span aria-hidden="true" className={`absolute top-9 bottom-0 left-[1.1rem] w-px md:hidden ${line}`} />}
          <span
            aria-hidden="true"
            className={`relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full font-display text-[0.8rem] font-bold ring-4 ${ring} ${
              dark ? 'bg-gold text-forest-950' : dot[tone]
            }`}
          >
            {String(i + 1).padStart(2, '0')}
          </span>
          <div className="md:mt-5">
            <h3 className={`!text-[1.02rem] ${dark ? '!text-white' : ''}`}>
              <span className="sr-only">Step {i + 1}: </span>
              {s.title}
            </h3>
            <p className={`mt-1 max-w-[32ch] text-[0.92rem] leading-relaxed ${dark ? 'text-white/70' : 'text-muted'}`}>{s.text}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
