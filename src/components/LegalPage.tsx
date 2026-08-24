import Link from "next/link";
import { Nav } from "./Nav";
import { Footer } from "./Footer";
import { Eyebrow } from "./Primitives";

export type LegalSection = { heading: string; body: string[] };

export function LegalPage({
  eyebrow,
  title,
  updated,
  sections,
}: {
  eyebrow: string;
  title: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Nav />
      <main id="innehall" className="px-4 pb-24 pt-36 sm:px-6 sm:pt-44">
        <article className="mx-auto max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className="mt-6 text-[clamp(2.25rem,5.5vw,3.25rem)] leading-[1.06] text-cream-50">
            {title}
          </h1>
          <p className="mt-4 font-mono text-[0.72rem] uppercase tracking-[0.14em] text-cream-600">
            Uppdaterad {updated}
          </p>

          <div className="mt-14 space-y-11">
            {sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-[1.4rem] leading-snug text-cream-50">
                  {section.heading}
                </h2>
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-[1rem] leading-relaxed text-cream-400"
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <Link
            href="/"
            className="mt-16 inline-flex items-center gap-2 text-[0.95rem] text-cream-400 transition-colors duration-300 hover:text-cream-50"
          >
            ← Tillbaka till startsidan
          </Link>
        </article>
      </main>
      <Footer />
    </>
  );
}
