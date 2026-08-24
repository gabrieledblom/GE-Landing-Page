import { hero, audience } from "@/content/site";
import { Eyebrow, Cta } from "./Primitives";
import { Reveal } from "./Reveal";
import { BookingMock } from "./BookingMock";

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-24 pt-36 sm:px-6 sm:pt-44 lg:pb-32">
      {/* Ambient mesh. Fixed-size radial washes, no blur filter on scrolling content. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60rem 40rem at 78% -8%, rgba(223,162,75,0.14), transparent 62%), radial-gradient(48rem 36rem at 6% 30%, rgba(22,36,31,0.85), transparent 60%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <Reveal>
            <Eyebrow>{hero.eyebrow}</Eyebrow>
          </Reveal>

          <Reveal delay={80}>
            <h1 className="mt-7 text-[clamp(2.75rem,7.5vw,4.75rem)] leading-[1.02] text-cream-50">
              {hero.headlineLead}{" "}
              <em className="not-italic text-amber-400">{hero.headlineAccent}</em>{" "}
              {hero.headlineTail}
            </h1>
          </Reveal>

          <Reveal delay={160}>
            <p className="mt-7 max-w-xl text-[1.08rem] leading-relaxed text-cream-400">
              {hero.body}
            </p>
          </Reveal>

          <Reveal delay={240}>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Cta href="#vantelista">{hero.primaryCta}</Cta>
              <Cta href="#process" variant="ghost">
                {hero.secondaryCta}
              </Cta>
            </div>
            <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cream-600">
              {hero.reassurance}
            </p>
          </Reveal>
        </div>

        <Reveal delay={200}>
          <BookingMock />
        </Reveal>
      </div>

      <Reveal delay={320}>
        <div className="mx-auto mt-20 flex max-w-6xl flex-wrap items-center gap-x-3 gap-y-3 border-t border-cream-50/[0.07] pt-8">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
            {audience.label}
          </span>
          {audience.items.map((item) => (
            <span
              key={item}
              className="rounded-full bg-cream-50/[0.035] px-3.5 py-1.5 text-[0.82rem] text-cream-400 hairline"
            >
              {item}
            </span>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
