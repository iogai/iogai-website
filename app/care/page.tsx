import type { Metadata } from "next";
import Link from "next/link";
import { Logo } from "@/components/Logo";
import { PhoneMenu } from "@/components/PhoneMenu";
import { UrgentRepair } from "@/components/UrgentRepair";
import { Footer } from "@/components/sections/Footer";
import { CTA } from "@/components/ui/CTA";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { site, rating, bookingUrl } from "@/lib/copy";

// IOGAI Care membership. Prices approved by the owner on Nov 26, 2026.
export const metadata: Metadata = {
  title: "IOGAI Care — Home, Rental, Business & Marine Refrigeration Plans | IOGAI",
  description:
    "IOGAI Care: Home & Rental ($119 per home visit or rental turnover check), Business (from $159/month per location) and Marine ($169 per dock visit). Scheduled cleaning, priority service, 15% off our standard repair price. Orange County, Long Beach & South Bay.",
  alternates: { canonical: "/care" },
};

const plans = [
  {
    name: "IOGAI Care Home & Rental",
    price: "$119",
    per: "per home visit or rental turnover check",
    for: "For homeowners, landlords, property managers, HOAs and vacation-rental owners across Orange County, Long Beach and the South Bay.",
    items: [
      "Condenser cleaning and a full performance check",
      "Door seals, fans, ice maker and temperatures checked",
      "Rentals: every refrigerator and freezer in the unit checked and documented at turnover",
      "We schedule with your tenant and send you the photo report",
      "Written estimate approved before any repair; one monthly invoice for managers",
      "Priority scheduling and 15% off our standard repair price",
    ],
    cta: "Book Care Home & Rental",
    note: "Homes: $119 covers one refrigerator; second refrigerator or freezer +$95, wine cooler +$75 on the same visit. Rentals: $119 per unit turnover check. No annual fee and no contract term. Nothing to pay when you book: you pay after each visit.",
  },
  {
    name: "IOGAI Care Business",
    price: "from $159",
    per: "per month, per location (minimum)",
    for: "For restaurants, bars, cafés, markets and other businesses: ice machines, reach-in refrigerators and freezers, prep tables and bar coolers.",
    items: [
      "Full refrigeration maintenance visit every 3 months",
      "Ice machine cleaning and sanitizing every 6 months",
      "Condenser coil cleaning, drain lines and electrical checks",
      "Priority dispatch for urgent calls, 24/7",
      "15% off our standard repair price",
      "Photo report and temperature log after every visit, ready for your health inspection",
    ],
    cta: "Book Care Business",
    note: "Your price = your units × the table below. Monthly (no long-term commitment) or yearly (paid ahead, 10% less).",
  },
  {
    name: "IOGAI Care Marine",
    price: "$169",
    per: "per dock visit, first refrigeration unit",
    for: "For boat and yacht owners: 12V/24V refrigerators, freezers and ice makers, serviced at your slip in Newport Beach, Dana Point & Huntington Harbour.",
    items: [
      "Coil cleaning, fan and airflow check",
      "12V/24V power checked at the compressor under load",
      "Control module fault codes read, ice maker cleaned",
      "Photo report to you and your yacht manager",
      "We text you before the season and after it",
      "Each extra unit +$95 on the same visit; 15% off our standard repair price",
    ],
    cta: "Book Care Marine",
    note: "No annual fee. Nothing to pay when you book: you pay after each visit. Two visits a year, before and after the season, is what we recommend. Charter and managed fleets: ask about a yearly plan.",
  },
];


const restaurantUnits = [
  { unit: "Reach-in, prep table, bar cooler, undercounter", what: "Visit every 3 months: condenser coil, drain, door seals, fans, temperature, photo", month: "$29", year: "$313" },
  { unit: "Ice machine, undercounter", what: "Every 3 months: check. Every 6 months: full clean, sanitize, descale", month: "$39", year: "$421" },
  { unit: "Ice machine with bin", what: "Every 3 months: check. Every 6 months: full clean, sanitize, descale, bin", month: "$59", year: "$637" },
  { unit: "Water filter (each ice machine)", what: "Changed once a year", month: "Cartridge at parts price", year: "Installation included" },
];

const rules = [
  "Pay first, then we start: the first month (or the year) is paid before the first visit.",
  "Your card is verified and kept on file when you join. The monthly plan is billed automatically on the 1st, in advance.",
  "We text you 2 weeks before each scheduled visit.",
  "Your unit list and price are written into your plan. New units are added at the table price.",
  "If a payment fails, scheduled visits pause until the account is current.",
  "Repairs: written quote first. Parts are ordered after a 50% deposit; the balance is due when the repair is done.",
  "15% off our standard repair price and priority dispatch apply while your plan is current.",
  "If we arrive on schedule and can't reach the equipment, the visit counts as completed.",
];

const faq = [
  {
    q: "Who is IOGAI Care for?",
    a: "Homeowners, landlords, property managers, HOAs and vacation-rental owners (Care Home & Rental); restaurants, bars, cafés, markets and other businesses (Care Business); boat and yacht owners (Care Marine). One standard for all: price approved before any work.",
  },
  {
    q: "What is IOGAI Care?",
    a: "A maintenance membership: scheduled service by refrigeration specialists, priority when something fails, and 15% off our standard repair price. It keeps equipment cleaner, running longer and failing less.",
  },
  {
    q: "How much does it cost?",
    a: "IOGAI Care Home & Rental: $119 per home visit for one refrigerator (each additional refrigerator or freezer on the same visit +$95, each wine cooler +$75), or $119 per rental unit turnover check; no annual fee. IOGAI Care Business: from $159 per month per location. IOGAI Care Marine: $169 per dock visit for the first refrigeration unit, each extra unit +$95 on the same visit; no annual fee. Every repair is quoted in writing and approved before work.",
  },
  {
    q: "What decides the Business price?",
    a: "Simple math: each reach-in, prep table or bar cooler is $29 a month, each undercounter ice machine $39, each ice machine with bin $59. Add them up; the minimum is $159 a month per location. Example: 8 coolers and 1 ice machine with bin = $291 a month, or $3,143 a year paid ahead (10% less). Water filters are changed once a year; the cartridge is billed at our parts price, installation included. Your unit list and price are written into your plan before anything starts.",
  },
  {
    q: "Is this insurance or a warranty?",
    a: "No. IOGAI Care covers scheduled maintenance, priority scheduling and 15% off our standard repair price, shown on your written estimate. Repairs are diagnosed and quoted in writing, and you approve the price before any work. Every repair carries our written warranty: 90 days on parts and labor.",
  },
  {
    q: "What does priority mean?",
    a: "Members are scheduled ahead of non-members when a slot opens, and Business members get priority dispatch for urgent calls, 24 hours a day, 7 days a week. We always confirm the actual arrival window by phone or text.",
  },
  {
    q: "Does it renew automatically? How do I cancel?",
    a: "Home & Rental and Marine have no contract term and nothing renews. Nothing is charged when you book; you pay after each visit. Business Monthly: billed automatically on the 1st, in advance; cancel with 30 days' written notice. If you cancel, visits already received are settled at the per-visit price ($85 per cooler, $235 undercounter ice machine, $355 ice machine with bin) minus what you've paid. Business Yearly: paid ahead, 10% less, price locked for 12 months; if you cancel early, unused months are refunded after visits received are settled at the per-visit price.",
  },
  {
    q: "Will I get records for the health inspector?",
    a: "Yes. California requires cold food held at 41°F or below (Health and Safety Code 113996). Business members get a service and temperature log for every unit after each visit, ready to show an inspector.",
  },
  {
    q: "Which equipment?",
    a: "Built-in and high-end refrigerators, freezers and wine storage at home, commercial ice machines, reach-ins, prep tables and bar coolers, and self-contained 12V/24V refrigerators, freezers and ice makers on boats. Manufacturers recommend regular service, the health department checks it — we take care of it.",
  },
  {
    q: "Where do you serve?",
    a: "Orange County, Long Beach and the South Bay. Boats: at the slip in Newport Beach, Dana Point & Huntington Harbour.",
  },
];

export default function CarePage() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "IOGAI Care membership",
    provider: { "@id": "https://iogai.com/#business" },
    areaServed: ["Orange County", "Long Beach", "South Bay"],
    offers: [
      { "@type": "Offer", name: "IOGAI Care Home & Rental visit", price: "119", priceCurrency: "USD" },
      { "@type": "Offer", name: "IOGAI Care Business", price: "159", priceCurrency: "USD", priceSpecification: { "@type": "UnitPriceSpecification", price: "159", priceCurrency: "USD", unitText: "MONTH" } },
      { "@type": "Offer", name: "IOGAI Care Marine dock visit", price: "169", priceCurrency: "USD" },
    ],
  };
  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }} />
      <header className="border-b border-hairline bg-paper">
        <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-5 sm:px-8">
          <Link href="/">
            <Logo />
          </Link>
          <PhoneMenu placement="text" className="py-3 text-sm font-medium text-ink transition-colors hover:text-accent" />
        </div>
      </header>

      <main id="main" className="mx-auto max-w-5xl px-5 py-10 sm:px-8 sm:py-14">
        <Eyebrow>Maintenance plans</Eyebrow>
        <h1 className="display mt-5 text-[clamp(2rem,5vw,3.25rem)] text-ink">IOGAI Care</h1>
        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-2">
          Your refrigeration, looked after before it fails. Scheduled service by refrigeration specialists,
          priority when you need us, and 15% off our standard repair price, shown on your written estimate. Rated {rating.value} stars across{" "}
          {rating.count} Google reviews.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {plans.map((p) => (
            <section key={p.name} className="flex flex-col rounded-2xl border border-hairline p-7">
              <h2 className="font-display text-xl font-semibold text-ink">{p.name}</h2>
              <p className="mt-2 text-sm text-ink-2">{p.for}</p>
              <p className="mt-6">
                <span className="display text-4xl text-ink">{p.price}</span>{" "}
                <span className="text-sm text-ink-2">{p.per}</span>
              </p>
              <ul className="mt-6 flex-1 space-y-3">
                {p.items.map((i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-ink-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {i}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-xs leading-relaxed text-ink-3">{p.note}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <CTA href={bookingUrl} variant="solid" target="_blank" rel="noopener noreferrer">
                  {p.cta}
                </CTA>
                <CTA href={site.phoneHref} variant="ghost">
                  Call {site.phoneDisplay}
                </CTA>
              </div>
              <p className="mt-3 text-xs text-ink-3">In online booking, choose IOGAI Care Plans, then {p.name}.</p>
            </section>
          ))}
        </div>


        <section className="mt-16">
          <h2 className="font-display text-xl font-semibold text-ink">Business pricing — count your units</h2>
          <p className="mt-3 max-w-3xl text-sm leading-relaxed text-ink-2">
            Add up your equipment. That is your monthly price. Minimum $159 a month per location.
          </p>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-hairline">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-paper text-ink">
                <tr>
                  <th className="px-5 py-3 font-medium">Unit</th>
                  <th className="px-5 py-3 font-medium">What we do</th>
                  <th className="px-5 py-3 font-medium">Monthly</th>
                  <th className="px-5 py-3 font-medium">Yearly (10% less)</th>
                </tr>
              </thead>
              <tbody className="text-ink-2">
                {restaurantUnits.map((u) => (
                  <tr key={u.unit} className="border-t border-hairline">
                    <td className="px-5 py-3 text-ink">{u.unit}</td>
                    <td className="px-5 py-3">{u.what}</td>
                    <td className="px-5 py-3 text-ink">{u.month}</td>
                    <td className="px-5 py-3">{u.year}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-ink-2">
            <span className="font-medium text-ink">Example:</span> 8 coolers + 1 ice machine with bin = $232 + $59 ={" "}
            <span className="font-medium text-ink">$291 a month</span>, or{" "}
            <span className="font-medium text-ink">$3,143 a year</span> paid ahead.
          </p>
          <h3 className="mt-10 font-display text-lg font-semibold text-ink">Simple, fair rules</h3>
          <ul className="mt-4 max-w-3xl space-y-3 text-sm text-ink-2">
            {rules.map((r) => (
              <li key={r} className="flex items-start gap-3">
                <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                {r}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-16 max-w-3xl">
          <h2 className="font-display text-xl font-semibold text-ink">The IOGAI Promise</h2>
          <p className="mt-4 leading-relaxed text-ink-2">
            Find it. Price it. Fix it with your OK. You approve the price before any work. If a repair we
            made fails within the warranty, we fix it: parts and labor free for 90 days. One
            Standard: Perfect.
          </p>
        </section>

        <section className="mt-12 max-w-3xl">
          <h2 className="font-display text-xl font-semibold text-ink">Questions</h2>
          <dl className="mt-6 space-y-6">
            {faq.map((f) => (
              <div key={f.q}>
                <dt className="font-medium text-ink">{f.q}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-ink-2">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>

        <div className="mt-16">
          <UrgentRepair />
        </div>

        <div className="mt-12 flex flex-wrap gap-6 text-sm">
          <Link href="/maintenance-contracts" className="text-ink-2 hover:text-accent">
            Restaurant maintenance schedule →
          </Link>
          <Link href="/repair" className="text-ink-2 hover:text-accent">
            Repair problems we fix →
          </Link>
        </div>
      </main>

      <Footer showCare={false} />
    </>
  );
}
