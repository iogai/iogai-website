"use client";

import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { bookingUrl } from "@/lib/copy";
import { track } from "@/lib/track";

// IOGAI Care on the homepage, right under the hero, so a customer finds the
// three plans without knowing /care exists. Prices approved by the owner.
const plans = [
  {
    name: "Care Home & Rental",
    price: "$119",
    per: "per visit",
    body: "One refrigerator cleaned and checked, photo report. Extra refrigerator or freezer +$95, wine cooler +$75. Rentals: $119 per unit at turnover.",
  },
  {
    name: "Care Business",
    price: "from $159",
    per: "per month",
    body: "Restaurants, bars and markets. Priced by your units: $29 per cooler, $39 or $59 per ice machine. Temperature log for your health inspection.",
  },
  {
    name: "Care Marine",
    price: "$169",
    per: "per dock visit",
    body: "Boat and yacht refrigeration at your slip in Newport Beach, Dana Point & Huntington Harbour. Each extra unit +$95. Photo report to you and your yacht manager.",
  },
];

export function CarePlans() {
  return (
    <section id="care" className="scroll-mt-20 bg-mist">
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <Reveal className="max-w-2xl">
          <Eyebrow>IOGAI Care Plans</Eyebrow>
          <h2 className="display mt-5 text-[clamp(2rem,4.5vw,3.25rem)] text-ink">
            Keep it cold before it fails
          </h2>
          <p className="mt-6 text-base leading-relaxed text-ink-2">
            Scheduled service, priority when something breaks, and 15% off our standard repair price.
            No annual fee for Home and Marine. Nothing to pay when you book.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {plans.map((p, i) => (
            <Reveal key={p.name} delay={i * 0.06}>
              <div className="flex h-full flex-col rounded-2xl border border-hairline bg-paper p-7">
                <h3 className="font-display text-lg font-semibold text-ink">IOGAI {p.name}</h3>
                <p className="mt-4">
                  <span className="display text-4xl text-ink">{p.price}</span>{" "}
                  <span className="text-sm text-ink-2">{p.per}</span>
                </p>
                <p className="mt-4 flex-1 text-sm leading-relaxed text-ink-2">{p.body}</p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Link
                    href={bookingUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => track("care_plan_click", { plan: p.name, from: "home", action: "book" })}
                    className="inline-flex h-11 items-center rounded-md bg-accent px-5 text-sm font-medium text-ink transition-colors hover:bg-accent-strong hover:text-paper"
                  >
                    Book {p.name.replace("Care ", "")}
                  </Link>
                  <Link
                    href="/care"
                    onClick={() => track("care_plan_click", { plan: p.name, from: "home", action: "details" })}
                    className="text-sm font-medium text-ink underline-offset-4 hover:underline"
                  >
                    Plan details →
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <p className="mt-6 text-xs text-ink-3">
          In online booking, choose IOGAI Care Plans, then your plan. Repairs are quoted in writing before any work.
        </p>
      </div>
    </section>
  );
}
