import { features } from "@/content/site";
import { SectionHeading } from "./Primitives";
import { Reveal } from "./Reveal";
import { iconMap, type IconName } from "./Icons";

/** Asymmetric bento above md; a clean single column below it. */
const span: Record<string, string> = {
  wide: "md:col-span-2",
  tall: "md:col-span-1 md:row-span-2",
  normal: "md:col-span-1",
};

export function Features() {
  return (
    <section id="funktioner" className="px-4 py-28 sm:px-6 lg:py-36">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading eyebrow={features.eyebrow} heading={features.heading} />
        </Reveal>

        <div className="mt-14 grid auto-rows-auto grid-cols-1 gap-4 md:grid-cols-3 md:gap-5">
          {features.items.map((item, i) => {
            const Icon = iconMap[item.icon as IconName];
            return (
              <Reveal
                key={item.title}
                delay={i * 70}
                className={`${span[item.size]} h-full`}
              >
                <div className="group h-full rounded-[2rem] bg-cream-50/[0.03] p-1.5 transition-colors duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] hairline hover:bg-cream-50/[0.06]">
                  <div className="flex h-full flex-col rounded-[1.625rem] bg-ink-900 p-7 inner-lift sm:p-8">
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-cream-50/[0.04] text-cream-200 transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:-translate-y-0.5">
                      <Icon className="h-[1.35rem] w-[1.35rem]" />
                    </span>
                    <h3 className="mt-6 text-[1.4rem] leading-snug text-cream-50">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-[0.97rem] leading-relaxed text-cream-400">
                      {item.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
