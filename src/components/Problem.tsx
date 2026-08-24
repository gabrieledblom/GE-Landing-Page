import { problem } from "@/content/site";
import { SectionHeading } from "./Primitives";
import { Reveal } from "./Reveal";
import { CheckIcon, CrossIcon } from "./Icons";

export function Problem() {
  return (
    <section id="problemet" className="px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            eyebrow={problem.eyebrow}
            heading={problem.heading}
            body={problem.body}
          />
        </Reveal>

        <div className="mt-14 grid gap-4 lg:grid-cols-2 lg:gap-5">
          <Reveal delay={80}>
            <div className="h-full rounded-[2rem] bg-cream-50/[0.02] p-1.5 hairline">
              <div className="h-full rounded-[1.625rem] bg-ink-950 p-7 sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
                  {problem.before.label}
                </p>
                <ul className="mt-7 space-y-4">
                  {problem.before.items.map((item) => (
                    <li key={item} className="flex gap-3.5 text-[0.98rem] leading-relaxed text-cream-400">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cream-50/[0.05] text-cream-600">
                        <CrossIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="h-full rounded-[2rem] bg-amber-400/[0.07] p-1.5 hairline">
              <div className="h-full rounded-[1.625rem] bg-ink-900 p-7 inner-lift sm:p-8">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-amber-300">
                  {problem.after.label}
                </p>
                <ul className="mt-7 space-y-4">
                  {problem.after.items.map((item) => (
                    <li key={item} className="flex gap-3.5 text-[0.98rem] leading-relaxed text-cream-200">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-amber-400/15 text-amber-300">
                        <CheckIcon className="h-3 w-3" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
