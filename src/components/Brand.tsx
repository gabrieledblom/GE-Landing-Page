/**
 * GE Studio mark.
 *
 * An open arc reads as the G; three right-aligned strokes inside the opening
 * read as the E — and, deliberately, as rows in a calendar. The middle stroke
 * is amber: the slot that just got booked.
 */
export function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
      role="presentation"
    >
      <path
        d="M23.42 8.58 A 10.5 10.5 0 1 0 23.42 23.42"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M13.5 11.6 H 21.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M13.5 16 H 19.1"
        stroke="var(--color-amber-400)"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M13.5 20.4 H 21.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <Mark className="h-7 w-7 text-cream-50" />
      <span className="font-display text-[1.35rem] leading-none tracking-[-0.01em] text-cream-50">
        GE Studio
      </span>
    </span>
  );
}
