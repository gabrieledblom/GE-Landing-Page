import Link from "next/link";
import { footer, site } from "@/content/site";
import { Wordmark } from "./Brand";

export function Footer() {
  return (
    <footer className="border-t border-cream-50/[0.07] px-4 py-16 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <Wordmark />
            <p className="mt-5 max-w-xs text-[0.95rem] leading-relaxed text-cream-400">
              {footer.blurb}
            </p>
            <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
              {site.launch}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h2 className="font-mono text-[10px] uppercase tracking-[0.2em] text-cream-600">
                {col.title}
              </h2>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-[0.95rem] text-cream-400 transition-colors duration-300 hover:text-cream-50"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-cream-50/[0.07] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[0.72rem] text-cream-600">
            © {new Date().getFullYear()} {site.name}
          </p>
          <ul className="flex gap-6">
            {footer.legal.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-mono text-[0.72rem] text-cream-600 transition-colors duration-300 hover:text-cream-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
