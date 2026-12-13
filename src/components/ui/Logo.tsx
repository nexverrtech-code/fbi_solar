
/** Brand mark: a sun arc above a water drop, in brand colours. */
export function LogoMark({ className = 'size-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" focusable="false">
      <rect width="48" height="48" rx="11" fill="#103D32" />
      <circle cx="24" cy="21" r="6.5" fill="#D8A83D" />
      <g stroke="#D8A83D" strokeWidth="2.4" strokeLinecap="round">
        <path d="M24 8.5v3.2M13.4 13l2.2 2.3M34.6 13l-2.2 2.3M9.5 21h3.2M35.3 21h3.2" />
      </g>
      <path d="M24 26.5c-3.9 4.6-6.2 7.6-6.2 10.4a6.2 6.2 0 0 0 12.4 0c0-2.8-2.3-5.8-6.2-10.4Z" fill="#167BA7" stroke="#103D32" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ light = false, compact = false }: { light?: boolean; compact?: boolean }) {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="size-10 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className={`font-display text-[1.12rem] font-extrabold tracking-[-0.02em] ${light ? 'text-white' : 'text-forest'}`}>
          FBI Solar <span className={light ? "text-gold" : "text-gold-700"}>&amp;</span> Water
        </span>
        {!compact && (
          <span className={`mt-1 text-[0.66rem] font-semibold uppercase tracking-[0.14em] max-[359px]:hidden ${light ? 'text-white/65' : 'text-muted'}`}>
            Renewable Energy Solutions
          </span>
        )}
      </span>
    </span>
  );
}
