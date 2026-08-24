import Link from "next/link";
import { ArrowIcon } from "./Icons";

/**
 * Double-bezel container: an outer tray with a hairline, holding an inner
 * core with a concentric radius. Cards read as machined objects sitting on
 * the page rather than rectangles printed onto it.
 */
export function Shell({
  children,
  className = "",
  innerClassName = "",
}: {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div
      className={`rounded-[2rem] bg-cream-50/[0.035] p-1.5 hairline ${className}`}
    >
      <div
        className={`h-full rounded-[1.625rem] bg-ink-900 p-7 inner-lift sm:p-8 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

export function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex w-max shrink-0 self-start items-center gap-2 rounded-full bg-cream-50/[0.04] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-400 hairline">
      <span className="h-1 w-1 rounded-full bg-amber-400" aria-hidden="true" />
      {children}
    </span>
  );
}

type CtaProps = {
  children: React.ReactNode;
  href?: string;
  type?: "button" | "submit";
  variant?: "solid" | "ghost";
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
};

/**
 * Button-in-button CTA. The trailing arrow lives in its own circular well and
 * drifts diagonally on hover; the whole control presses in on click.
 */
export function Cta({
  children,
  href,
  type = "button",
  variant = "solid",
  disabled = false,
  className = "",
  onClick,
}: CtaProps) {
  const solid =
    "bg-amber-400 text-ink-950 hover:bg-amber-300 disabled:bg-amber-400/40 disabled:text-ink-950/50";
  const ghost =
    "bg-cream-50/[0.04] text-cream-50 hairline hover:bg-cream-50/[0.08]";

  const shared = `group inline-flex items-center gap-3 rounded-full py-2.5 pl-6 pr-2.5 text-[0.95rem] font-medium transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] disabled:cursor-not-allowed disabled:active:scale-100 ${
    variant === "solid" ? solid : ghost
  } ${className}`;

  const well =
    variant === "solid" ? "bg-ink-950/10 text-ink-950" : "bg-cream-50/10 text-cream-50";

  const inner = (
    <>
      <span>{children}</span>
      <span
        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-px group-hover:translate-x-1 group-hover:scale-105 ${well}`}
        aria-hidden="true"
      >
        <ArrowIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={shared}>
        {inner}
      </Link>
    );
  }

  return (
    <button type={type} disabled={disabled} onClick={onClick} className={shared}>
      {inner}
    </button>
  );
}

export function SectionHeading({
  eyebrow,
  heading,
  body,
  className = "",
}: {
  eyebrow: string;
  heading: string;
  body?: string;
  className?: string;
}) {
  return (
    <div className={`max-w-2xl ${className}`}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 className="mt-6 text-[clamp(2rem,5vw,3.25rem)] leading-[1.06] text-cream-50">
        {heading}
      </h2>
      {body ? (
        <p className="mt-5 text-[1.05rem] leading-relaxed text-cream-400">{body}</p>
      ) : null}
    </div>
  );
}
