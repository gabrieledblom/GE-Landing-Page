import { waitlist } from "@/content/site";
import { Eyebrow } from "./Primitives";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function Waitlist() {
  return (
    <section id="vantelista" className="relative px-4 py-28 sm:px-6 lg:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(46rem 30rem at 50% 105%, rgba(223,162,75,0.12), transparent 65%)",
        }}
      />

      <Reveal>
        <div className="mx-auto max-w-5xl rounded-[2.25rem] bg-cream-50/[0.05] p-1.5 hairline">
          <div className="grid gap-10 rounded-[1.875rem] bg-ink-900 p-8 inner-lift sm:p-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col justify-center">
              <Eyebrow>{waitlist.eyebrow}</Eyebrow>
              <h2 className="mt-6 text-[clamp(2rem,4.5vw,3rem)] leading-[1.06] text-cream-50">
                {waitlist.heading}
              </h2>
              <p className="mt-5 max-w-md text-[1.02rem] leading-relaxed text-cream-400">
                {waitlist.body}
              </p>
            </div>

            <div className="lg:border-l lg:border-cream-50/[0.07] lg:pl-14">
              <WaitlistForm />
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
