import { pricing } from "@/content/site";
import { SectionHeading, Cta } from "./Primitives";
import { Reveal } from "./Reveal";
import { CheckIcon } from "./Icons";

export function Pricing() {
  return (
    <section id="pris" className="px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow={pricing.eyebrow}
            heading={pricing.heading}
            body={pricing.body}
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-3 lg:gap-5">
          {pricing.tiers.map((tier, i) => (
            <Reveal key={tier.name} delay={i * 90} className="h-full">
              <div
                className={`flex h-full flex-col rounded-[2rem] p-1.5 hairline ${
                  tier.featured ? "bg-amber-400/[0.09]" : "bg-cream-50/[0.03]"
                }`}
              >
                <div
                  className={`flex h-full flex-col rounded-[1.625rem] p-7 inner-lift sm:p-8 ${
                    tier.featured ? "bg-ink-850" : "bg-ink-900"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-400">
                      {tier.name}
                    </h3>
                    {"badge" in tier && tier.badge ? (
                      <span className="rounded-full bg-amber-400 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-ink-950">
                        {tier.badge}
                      </span>
                    ) : null}
                  </div>

                  <p className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-[2.75rem] leading-none text-cream-50">
                      {tier.price}
                    </span>
                    {tier.unit ? (
                      <span className="font-mono text-[0.95rem] text-cream-400">{tier.unit}</span>
                    ) : null}
                  </p>
                  <p className="mt-3 text-[0.95rem] text-cream-400">{tier.pitch}</p>

                  <ul className="mt-7 flex-1 space-y-3 border-t border-cream-50/[0.07] pt-7">
                    {tier.features.map((f) => (
                      <li key={f} className="flex gap-3 text-[0.93rem] leading-relaxed text-cream-200">
                        <span className="mt-1 shrink-0 text-amber-400">
                          <CheckIcon className="h-3.5 w-3.5" />
                        </span>
                        {f}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 pt-1">
                    <Cta
                      href="#vantelista"
                      variant={tier.featured ? "solid" : "ghost"}
                      className="w-full justify-between"
                    >
                      {tier.cta}
                    </Cta>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={120}>
          <p className="mt-8 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cream-600">
            {pricing.note}
          </p>
        </Reveal>
      </div>
    </section>
  );
}
