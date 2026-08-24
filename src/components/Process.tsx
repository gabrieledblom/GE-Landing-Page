import { process } from "@/content/site";
import { SectionHeading } from "./Primitives";
import { Reveal } from "./Reveal";

export function Process() {
  return (
    <section id="process" className="px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={process.eyebrow} heading={process.heading} />
        </Reveal>

        <ol className="mt-14 grid gap-4 md:grid-cols-3 md:gap-5">
          {process.steps.map((step, i) => (
            <Reveal as="li" key={step.n} delay={i * 90} className="h-full">
              <div className="flex h-full flex-col rounded-[2rem] bg-cream-50/[0.03] p-1.5 hairline">
                <div className="flex h-full flex-col rounded-[1.625rem] bg-ink-900 p-7 inner-lift sm:p-8">
                  <div className="flex items-baseline justify-between">
                    <span className="font-display text-[2.75rem] leading-none text-amber-400">
                      {step.n}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
                      {step.meta}
                    </span>
                  </div>
                  <h3 className="mt-8 text-[1.35rem] leading-snug text-cream-50">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-[0.97rem] leading-relaxed text-cream-400">
                    {step.body}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
