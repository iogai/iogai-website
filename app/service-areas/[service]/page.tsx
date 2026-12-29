import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Logo } from "@/components/Logo";
import { PhoneMenu } from "@/components/PhoneMenu";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/ui/CTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site, services, rating } from "@/lib/copy";
import { locations, type Region } from "@/lib/locations";

// Service hub: one page per service with every city we serve.
// Google Ads sitelinks land here (e.g. Commercial Repair).
const REGIONS = Array.from(new Set(locations.map((l) => l.region))) as Region[];

export function generateStaticParams() {
  return services.items.map((s) => ({ service: s.slug }));
}

function getService(slug: string) {
  return services.items.find((s) => s.slug === slug) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ service: string }>;
}): Promise<Metadata> {
  const { service } = await params;
  const svc = getService(service);
  if (!svc) return {};
  return {
    title: `${svc.titleName} in Orange County & Long Beach | IOGAI`,
    description: `${svc.body} Serving ${locations.length} cities across Orange County, Long Beach and the South Bay. Call ${site.phoneDisplay}.`,
    alternates: { canonical: `/service-areas/${svc.slug}` },
  };
}

export default async function ServiceHubPage({
  params,
}: {
  params: Promise<{ service: string }>;
}) {
  const { service } = await params;
  const svc = getService(service);
  if (!svc) notFound();

  const serviceLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `${svc.name} in Orange County & Long Beach, CA`,
    description: svc.body,
    provider: { "@id": "https://iogai.com/#business" },
    areaServed: locations.map((l) => ({ "@type": "City", name: l.city })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceLd) }}
      />
      <header className="border-b border-hairline bg-paper">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link href="/">
            <Logo />
          </Link>
          <PhoneMenu placement="text" className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent" />
        </div>
      </header>

      <main id="main" className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-20">
        <Eyebrow>Orange County, Long Beach &amp; South Bay</Eyebrow>
        <h1 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)] text-ink">{svc.name}</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink-2">{svc.body}</p>
        <p className="mt-4 leading-relaxed text-ink-2">
          IOGAI is based at {site.address} and serves {locations.length} cities across Orange County, Long Beach and the South Bay.
          {" "}Hours: {site.hours}. Rated {rating.value} stars across {rating.count} Google reviews.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <CTA href={site.phoneHref} variant="solid">
            Call {site.phoneDisplay}
          </CTA>
          <CTA href="/#contact" variant="ghost">
            Book online
          </CTA>
        </div>

        <div className="mt-16 border-t border-hairline pt-10">
          <h2 className="font-display text-xl font-semibold text-ink">
            {locations.length} cities we serve
          </h2>
          {REGIONS.map((region) => (
            <section key={region} className="mt-8">
              <h3 className="text-sm font-medium uppercase tracking-wide text-ink-3">{region}</h3>
              <ul className="mt-3 flex flex-wrap gap-2.5">
                {locations
                  .filter((l) => l.region === region)
                  .map((l) => (
                    <li key={l.slug}>
                      <Link
                        href={`/service-areas/${svc.slug}/${l.slug}`}
                        className="inline-flex items-center rounded-md border border-hairline px-3.5 py-1.5 text-sm text-ink-2 transition-colors hover:border-accent hover:text-ink"
                      >
                        {l.city}
                      </Link>
                    </li>
                  ))}
              </ul>
            </section>
          ))}
        </div>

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
