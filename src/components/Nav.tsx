"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Wordmark, Mark } from "./Brand";
import { nav, site } from "@/content/site";

export function Nav() {
  const [open, setOpen] = useState(false);

  // Lock the page behind the overlay, and let Escape close it.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-40 flex justify-center px-4 pt-5 sm:pt-6">
        <nav
          aria-label="Huvudmeny"
          className="pointer-events-auto flex w-full max-w-4xl items-center gap-2 rounded-full bg-ink-950/70 p-2 pl-5 backdrop-blur-2xl hairline"
        >
          <Link
            href="/"
            className="mr-auto flex items-center"
            aria-label={`${site.name} — till toppen`}
          >
            <span className="hidden sm:block">
              <Wordmark />
            </span>
            <Mark className="h-7 w-7 text-cream-50 sm:hidden" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {nav.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-full px-3.5 py-2 text-[0.9rem] text-cream-400 transition-colors duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-cream-50/[0.06] hover:text-cream-50"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#vantelista"
            className="hidden rounded-full bg-amber-400 px-5 py-2.5 text-[0.9rem] font-medium text-ink-950 transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:bg-amber-300 active:scale-[0.98] sm:block"
          >
            {nav.cta}
          </a>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobil-meny"
            aria-label={open ? "Stäng meny" : "Öppna meny"}
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cream-50/[0.06] transition-colors duration-300 hover:bg-cream-50/[0.1] lg:hidden"
          >
            <span
              className={`absolute h-px w-[1.15rem] bg-cream-50 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 rotate-45" : "-translate-y-1"
              }`}
            />
            <span
              className={`absolute h-px w-[1.15rem] bg-cream-50 transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? "translate-y-0 -rotate-45" : "translate-y-1"
              }`}
            />
          </button>
        </nav>
      </header>

      {/* Full-bleed overlay menu with a staggered mask reveal. */}
      <div
        id="mobil-meny"
        hidden={!open}
        className={`fixed inset-0 z-30 bg-ink-950/90 backdrop-blur-3xl transition-opacity duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8">
          <ul className="space-y-2">
            {nav.links.map((link, i) => (
              <li key={link.href} className="overflow-hidden">
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
                  className={`block font-display text-[2.6rem] leading-[1.15] text-cream-50 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#vantelista"
            onClick={() => setOpen(false)}
            style={{ transitionDelay: open ? `${120 + nav.links.length * 55}ms` : "0ms" }}
            className={`mt-10 inline-flex w-max items-center rounded-full bg-amber-400 px-7 py-3.5 font-medium text-ink-950 transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
              open ? "translate-y-0 opacity-100" : "translate-y-12 opacity-0"
            }`}
          >
            {nav.cta}
          </a>
        </div>
      </div>
    </>
  );
}
