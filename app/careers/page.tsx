import type { Metadata } from "next";
import { LegalShell } from "@/components/LegalShell";
import { site } from "@/lib/copy";

export const metadata: Metadata = {
  title: "Careers — Refrigeration & Appliance Technicians | IOGAI",
  description:
    "IOGAI is hiring refrigeration and appliance repair technicians in Huntington Beach and Orange County. W-2, Mon–Fri, hourly pay plus commission on every job.",
  alternates: { canonical: "https://iogai.com/careers" },
  robots: { index: true, follow: true },
};

const levels = [
  { name: "Junior", req: "0–1 year, ready to learn", pay: "$25/hr + 12%" },
  { name: "Technician", req: "EPA 608 certified", pay: "$30/hr + 17%" },
  { name: "Senior", req: "EPA Universal, sealed systems", pay: "$36/hr + 20%" },
];

const smsHref = "sms:+14244217771?&body=" + encodeURIComponent("Hi, I want to apply for the technician job. My level and experience: ");
const referHref = "sms:+14244217771?&body=" + encodeURIComponent("Technician referral. Name and phone: ");

const jobLd = {
  "@context": "https://schema.org",
  "@type": "JobPosting",
  title: "Refrigeration & Appliance Repair Technician",
  description:
    "<p>IOGAI is hiring refrigeration and appliance repair technicians in Huntington Beach and Orange County. W-2, Monday–Friday, no weekend shifts. Steady dispatched calls.</p><p>Pay: Junior $25/hr + 12% of labor; Technician (EPA 608) $30/hr + 17%; Senior (EPA Universal) $36/hr + 20%. Strong technicians earn $70,000–$125,000+ per year.</p><p>Requirements: valid California driver's license; EPA 608 for Technician and Senior levels.</p>",
  datePosted: "2026-11-21",
  validThrough: "2027-02-28T23:59",
  employmentType: "FULL_TIME",
  hiringOrganization: {
    "@type": "Organization",
    name: "IOGAI - Appliance & Refrigeration Repair Service",
    sameAs: "https://iogai.com",
    logo: "https://iogai.com/media/real/logo-full.jpg",
  },
  jobLocation: {
    "@type": "Place",
    address: {
      "@type": "PostalAddress",
      streetAddress: "517 Frankfort Ave",
      addressLocality: "Huntington Beach",
      addressRegion: "CA",
      postalCode: "92648",
      addressCountry: "US",
    },
  },
  baseSalary: {
    "@type": "MonetaryAmount",
    currency: "USD",
    value: { "@type": "QuantitativeValue", minValue: 25, maxValue: 36, unitText: "HOUR" },
  },
  directApply: false,
};

export default function CareersPage() {
  return (
    <LegalShell title="We're hiring technicians" updated="November 21, 2026">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jobLd) }} />
      <p>
        IOGAI repairs refrigerators, freezers and commercial refrigeration across Huntington Beach and
        Orange County. The owner is a technician with 13 years in the field. We bring the jobs; you do
        great work and get paid for it.
      </p>

      <h2>Just finished high school? Start here.</h2>
      <p>
        You do not need experience. You need to show up on time, be honest and want to learn a real trade.
        Refrigeration keeps restaurants, hospitals and homes running — it is work that is always needed.
      </p>
      <ul>
        <li>Paid from day one at the Junior level, riding along with an experienced technician</li>
        <li>We teach you on real jobs: diagnostics, safety, customer respect, clean work</li>
        <li>We help you prepare for the EPA 608 certification — the first step to Technician pay</li>
        <li>A clear path: Junior → Technician → Senior, with pay that grows with your skill</li>
        <li>A steady W-2 job, a trade for life, and a team that does things the right way</li>
      </ul>

      <h2>Pay</h2>
      <p>Hourly pay plus a percentage of the labor on every job you complete.</p>
      <ul>
        {levels.map((l) => (
          <li key={l.name}>
            <strong>{l.name}</strong> ({l.req}): <strong>{l.pay}</strong>
          </li>
        ))}
      </ul>
      <p>Strong technicians earn $70,000–$125,000+ per year.</p>

      <h2>What you get</h2>
      <ul>
        <li>W-2 employment, Monday–Friday, no weekend shifts</li>
        <li>Steady dispatched calls — no chasing customers</li>
        <li>A clear path from Junior to Senior: learn faster, earn more</li>
        <li>Owner-led: old-world craftsmanship, American standards. English and Spanish spoken.</li>
      </ul>

      <h2>Know a great technician? Earn $500</h2>
      <p>
        Refer a technician we hire and earn <strong>$500</strong>: $250 after their first 30 days and $250 after 90 days.
        Text their name and number to <a href={referHref}>{site.phoneDisplay}</a>.
      </p>

      <h2>What we need</h2>
      <ul>
        <li>Valid California driver&rsquo;s license</li>
        <li>Honest work, clean diagnostics, respect for the customer&rsquo;s home or kitchen</li>
        <li>EPA 608 certification for Technician and Senior levels</li>
      </ul>

      <h2>Apply</h2>
      <p>
        Text <a href={smsHref}>{site.phoneDisplay}</a> with your level and experience (or &ldquo;new, ready to learn&rdquo;), or email{" "}
        <a href={site.emailHref}>{site.email}</a>{" "}with &ldquo;Technician&rdquo; in the subject.
      </p>
      <p>IOGAI is an equal opportunity employer. All qualified applicants are welcome.</p>
    </LegalShell>
  );
}
