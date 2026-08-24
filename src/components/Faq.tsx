import { faq } from "@/content/site";
import { SectionHeading } from "./Primitives";
import { Reveal } from "./Reveal";

/**
 * Native <details> so the accordion works before hydration, is keyboard
 * operable for free, and is announced correctly by screen readers.
 */
export function Faq() {
  return (
    <section id="faq" className="px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <Reveal>
          <SectionHeading eyebrow={faq.eyebrow} heading={faq.heading} />
        </Reveal>

        <div className="space-y-2.5">
          {faq.items.map((item, i) => (
            <Reveal key={item.q} delay={i * 60}>
              <details className="group rounded-[1.5rem] bg-cream-50/[0.03] px-6 py-5 transition-colors duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hairline open:bg-cream-50/[0.05] sm:px-7">
                <summary className="flex cursor-pointer list-none items-start justify-between gap-6 text-[1.02rem] leading-snug text-cream-50 [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span
                    aria-hidden="true"
                    className="relative mt-1.5 h-3 w-3 shrink-0"
                  >
                    <span className="absolute left-0 top-1/2 h-px w-3 -translate-y-1/2 bg-amber-400" />
                    <span className="absolute left-1/2 top-0 h-3 w-px -translate-x-1/2 bg-amber-400 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] group-open:rotate-90 group-open:opacity-0" />
                  </span>
                </summary>
                <p className="mt-4 max-w-prose text-[0.96rem] leading-relaxed text-cream-400">
                  {item.a}
                </p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
