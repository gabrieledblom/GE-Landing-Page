import type { Metadata, Viewport } from "next";
import { Instrument_Serif } from "next/font/google";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import { site, faq } from "@/content/site";
import "./globals.css";

const instrumentSerif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-instrument-serif",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} — ${site.tagline}`,
    template: `%s · ${site.name}`,
  },
  description: site.description,
  keywords: [
    "hemsida med bokningssystem",
    "bokningssystem",
    "webbyrå",
    "AI hemsida",
    "hemsida salong",
    "hemsida klinik",
    "boka tid online",
  ],
  authors: [{ name: site.name }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "sv_SE",
    url: site.url,
    siteName: site.name,
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} — ${site.tagline}`,
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#0b0a09",
  colorScheme: "dark",
};

/**
 * Structured data. FAQPage in particular is what lets Google and AI
 * assistants quote our answers directly.
 */
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${site.url}/#organisation`,
      name: site.name,
      url: site.url,
      email: site.email,
      description: site.description,
      areaServed: { "@type": "Country", name: "Sverige" },
    },
    {
      "@type": "WebSite",
      "@id": `${site.url}/#webbplats`,
      url: site.url,
      name: site.name,
      inLanguage: "sv-SE",
      publisher: { "@id": `${site.url}/#organisation` },
    },
    {
      "@type": "Service",
      name: "Hemsida med bokningssystem",
      provider: { "@id": `${site.url}/#organisation` },
      areaServed: { "@type": "Country", name: "Sverige" },
      description: site.description,
    },
    {
      "@type": "FAQPage",
      mainEntity: faq.items.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: { "@type": "Answer", text: item.a },
      })),
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="sv"
      // The bootstrap script below adds a class to this element before React
      // hydrates, so the server and client markup differ here by design.
      suppressHydrationWarning
      className={`${instrumentSerif.variable} ${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body className="grain antialiased">
        {/* Marks the document as JS-capable before first paint, which is what
            switches the scroll-reveal animations on. If this never runs, the
            page renders fully visible rather than blank. */}
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
        <a
          href="#innehall"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-amber-400 focus:px-5 focus:py-3 focus:text-ink-950"
        >
          Hoppa till innehåll
        </a>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </body>
    </html>
  );
}
