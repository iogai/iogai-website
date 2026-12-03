import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/ui/CTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site, marine } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Marine Refrigerator & Ice Maker Repair at Your Slip | IOGAI",
  description:
    "Boat and yacht refrigerator, freezer and ice maker repair at the dock from Dana Point and Newport to Long Beach, San Pedro, Redondo Beach and Marina del Rey. Dometic, Norcold, Isotherm, Vitrifrigo. Written price before any work.",
  alternates: { canonical: "/marine-refrigeration" },
};

const serviceLd = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Marine Refrigeration Repair",
  serviceType: "Boat and yacht refrigerator, freezer and ice maker repair",
  description:
    "Dockside repair of self-contained marine refrigerators, freezers and ice makers, including 12V/24V DC compressor systems, control modules, power and airflow faults.",
  provider: { "@id": "https://iogai.com/#business" },
  areaServed: ["Dana Point", "Newport Beach", "Huntington Beach", "Long Beach", "San Pedro", "Wilmington", "Redondo Beach", "Marina del Rey"],
  brand: marine.brands.map((name) => ({ "@type": "Brand", name })),
};

export default function MarineRefrigerationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <header className="border-b border-hairline bg-paper">
        <div className="mx-auto flex h-20 max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link href="/">
            <Logo />
          </Link>
          <a href={site.phoneHref} className="text-sm font-medium text-ink transition-colors hover:text-accent">
            {site.phoneDisplay}
          </a>
        </div>
      </header>

      <main id="main" className="mx-auto max-w-3xl px-5 py-16 sm:px-8 sm:py-20">
        <Eyebrow>{marine.label}</Eyebrow>
        <h1 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)] text-ink">{marine.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{marine.intro}</p>
        <p className="mt-4 rounded-xl border border-hairline p-5 text-sm leading-relaxed text-ink">{marine.price}</p>

        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink">What we repair on board</h2>
          <ul className="mt-5 space-y-5">
            {marine.equipment.map((e) => (
              <li key={e.k} className="rounded-xl border border-hairline p-5">
                <div className="font-semibold text-ink">{e.k}</div>
                <div className="mt-1 text-sm text-ink-2">{e.v}</div>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-sm text-ink-2">Brands we service: {marine.brands.join(" · ")}.</p>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink">Harbors we serve</h2>
          <ul className="mt-5 space-y-3">
            {marine.harbors.map((h) => (
              <li key={h} className="flex items-start gap-3 text-sm text-ink-2">
                <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {h}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-12">
          <h2 className="font-display text-xl font-semibold text-ink">How it works</h2>
          <ol className="mt-5 space-y-3">
            {marine.steps.map((s, i) => (
              <li key={s} className="flex items-start gap-3 text-sm text-ink-2">
                <span className="font-semibold text-ink">{String(i + 1).padStart(2, "0")}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>

        <p className="mt-10 text-xs leading-relaxed text-ink-2">
          {marine.scope} State registered &amp; insured · BHGS A50829 · {site.epa}.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <CTA href={site.phoneHref} variant="solid">
            Call {site.phoneDisplay}
          </CTA>
          <CTA href="/#contact" variant="ghost">
            {marine.cta}
          </CTA>
        </div>

        <p className="mt-10 text-sm leading-relaxed text-ink-2">
          Want it checked before the season?{" "}
          <Link href="/care" className="underline underline-offset-4 hover:text-accent">
            IOGAI Care Marine
          </Link>
          : $169 per dock visit for the first unit, each extra +$95, no annual fee.
        </p>

        <div className="mt-10">
          <Link href="/service-areas" className="text-sm text-ink-2 transition-colors hover:text-accent">
            ← All service areas
          </Link>
        </div>
      </main>

      <Footer />
    </>
  );
}
