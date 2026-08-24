/**
 * Hand-drawn, hairline-weight icons. Drawn for this brand rather than pulled
 * from a library, so the stroke weight matches the typography.
 */
type IconProps = { className?: string };

const base = "h-6 w-6";
const stroke = {
  stroke: "currentColor",
  strokeWidth: 1.1,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

function Frame({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" className={className ?? base} aria-hidden="true" role="presentation">
      {children}
    </svg>
  );
}

export function CalendarIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="3" y="5.5" width="18" height="15" rx="3" {...stroke} />
      <path d="M3 10.5h18M8 3.5v3M16 3.5v3" {...stroke} />
      <path d="M7.5 14.5h4" {...stroke} stroke="var(--color-amber-400)" strokeWidth={1.6} />
      <path d="M14 17.8h3" {...stroke} />
      <path d="M7.5 17.8h3" {...stroke} />
    </Frame>
  );
}

export function BoltIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M13.6 2.5 5.8 13.4h4.9l-1.3 8.1 8-11.1h-5l1.2-7.9Z" {...stroke} />
    </Frame>
  );
}

export function SlidersIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <path d="M4 7.5h16M4 12h16M4 16.5h16" {...stroke} />
      <circle cx="9" cy="7.5" r="2.1" {...stroke} fill="var(--color-ink-950)" />
      <circle cx="15.5" cy="12" r="2.1" {...stroke} stroke="var(--color-amber-400)" fill="var(--color-ink-950)" />
      <circle cx="7.5" cy="16.5" r="2.1" {...stroke} fill="var(--color-ink-950)" />
    </Frame>
  );
}

export function CardIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.6" {...stroke} />
      <path d="M2.5 10h19" {...stroke} />
      <path d="M6 14.5h3.5" {...stroke} stroke="var(--color-amber-400)" strokeWidth={1.6} />
      <path d="M16 14.5h2.5" {...stroke} />
    </Frame>
  );
}

export function SearchIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="10.8" cy="10.8" r="6.8" {...stroke} />
      <path d="M15.8 15.8 21 21" {...stroke} />
      <path d="M8 10.5h5.6" {...stroke} stroke="var(--color-amber-400)" strokeWidth={1.5} />
      <path d="M8.8 13.2h4" {...stroke} />
    </Frame>
  );
}

export function KeyIcon({ className }: IconProps) {
  return (
    <Frame className={className}>
      <circle cx="8" cy="8" r="4.4" {...stroke} />
      <path d="M11.2 11.2 20 20" {...stroke} />
      <path d="M17.4 17.4 15.4 19.4" {...stroke} />
      <path d="M19.2 15.6 17.2 17.6" {...stroke} stroke="var(--color-amber-400)" strokeWidth={1.5} />
    </Frame>
  );
}

export function ArrowIcon({ className = "h-3.5 w-3.5" }: IconProps) {
  return (
    <svg viewBox="0 0 14 14" className={className} aria-hidden="true" role="presentation">
      <path d="M3.5 10.5 10.5 3.5M5 3.5h5.5V9" {...stroke} strokeWidth={1.3} />
    </svg>
  );
}

export function CheckIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" role="presentation">
      <path d="M3 8.4 6.2 11.6 13 4.8" {...stroke} strokeWidth={1.4} />
    </svg>
  );
}

export function CrossIcon({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg viewBox="0 0 16 16" className={className} aria-hidden="true" role="presentation">
      <path d="M4.4 4.4l7.2 7.2M11.6 4.4l-7.2 7.2" {...stroke} strokeWidth={1.3} />
    </svg>
  );
}

export const iconMap = {
  calendar: CalendarIcon,
  bolt: BoltIcon,
  sliders: SlidersIcon,
  card: CardIcon,
  search: SearchIcon,
  key: KeyIcon,
} as const;

export type IconName = keyof typeof iconMap;
