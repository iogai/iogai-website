import type { Metadata } from "next";
import { MobileCTA } from "@/components/MobileCTA";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import "./globals.css";
import { MotionRoot } from "@/components/ui/MotionRoot";
import { Analytics } from "@/components/Analytics";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { services } from "@/lib/copy";

// LocalBusiness structured data — trust + Google rich results (rating stars, etc.)
// and a clean, factual entity for AI answer engines to cite.
const businessLd = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": "https://iogai.com/#business",
  name: "IOGAI - Appliance & Refrigeration Repair Service",
  description: "High-end and built-in refrigerator repair (Sub-Zero, Viking, Thermador, Miele, Liebherr) and commercial refrigeration across Huntington Beach, Orange County, Long Beach and the South Bay. Free diagnosis with an approved repair; $100 home / $135 commercial visit otherwise. Book online anytime.",
  telephone: "+14244217771",
  email: "support@iogai.com",
  url: "https://iogai.com",
  founder: { "@type": "Person", "@id": "https://iogai.com/#igor-ogai", name: "Igor Ogai", url: "https://igorogai.com" },
  sameAs: [
    "https://maps.google.com/maps?cid=4798157204614235950",
    "https://www.instagram.com/iogai.services",
    "https://www.youtube.com/@iogai.services",
    "https://www.tiktok.com/@iogai.services",
    "https://www.yelp.com/biz/iogai-refrigeration-huntington-beach",
    "https://www.facebook.com/ogai.frost",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      opens: "00:00",
      closes: "23:59",
    },
  ],
  priceRange: "$100–$135 service call",
  image: "https://iogai.com/media/real/iogai-team-van.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "517 Frankfort Ave",
    addressLocality: "Huntington Beach",
    addressRegion: "CA",
    postalCode: "92648",
    addressCountry: "US",
  },
  areaServed: ["Huntington Beach", "Orange County", "Long Beach", "Manhattan Beach", "Hermosa Beach", "Redondo Beach", "Palos Verdes Estates", "Rancho Palos Verdes"],
  serviceType: [...services.items.map((s) => s.name)],
};

// One Service entity per real offering, linked back to the business - lets
// an answer engine cite "IOGAI does X" for a specific service rather than
// only the business as a whole.
const servicesLd = [
  ...services.items.map((s) => ({
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.name,
    description: s.body,
    provider: { "@id": "https://iogai.com/#business" },
    areaServed: ["Huntington Beach", "Orange County", "Long Beach", "Manhattan Beach", "Hermosa Beach", "Redondo Beach", "Palos Verdes Estates", "Rancho Palos Verdes"],
  })),
];

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "IOGAI — High-End & Commercial Refrigeration Repair | Orange County & Long Beach",
  description:
    "Sub-Zero, Viking, Thermador, Miele & Liebherr repair by refrigeration specialists in Orange County & Long Beach. Free diagnosis when you approve the repair ($100 home / $135 business visit otherwise). Book online anytime.",
  metadataBase: new URL("https://iogai.com"),
  // Google Search Console site ownership verification (added 5 Sept 2026,
  // via HTML tag method - the property was otherwise unverified).
  verification: { google: "Zaqug4w0xnCIJGjh2PJnH3daafBuzwxMMcwgD4tUXkc" },
  keywords: [
    "Sub-Zero repair Orange County",
    "Viking refrigerator repair",
    "Thermador repair",
    "Sub-Zero refrigerator repair Newport Beach",
    "built-in refrigerator repair",
    "refrigerator repair Huntington Beach",
    "commercial refrigeration repair",
    "reach-in refrigerator repair",
    "ice maker repair",
    "ice machine repair Orange County",
    "Hoshizaki ice machine repair",
    "Manitowoc ice machine repair",
    "walk-in cooler repair Orange County",
    "refrigeration repair Huntington Beach",
  ],
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "IOGAI — High-End & Commercial Refrigeration Repair | Orange County & Long Beach",
    description:
      "High-end and built-in refrigerator repair — Sub-Zero, Viking, Thermador, Miele, Liebherr — plus commercial refrigeration. Free diagnosis with an approved repair; $100 home / $135 commercial visit otherwise. Book online anytime.",
    url: "https://iogai.com",
    siteName: "IOGAI",
    type: "website",
    images: [{ url: "/media/real/iogai-team-van.jpg", width: 1200, height: 630, alt: "The IOGAI team by the service van — appliance & refrigeration repair, Orange County & Long Beach" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "IOGAI — High-End & Commercial Refrigeration Repair | Orange County & Long Beach",
    description: "High-end & built-in refrigerator repair in Orange County & Long Beach. Sub-Zero, Viking, Thermador, Miele, Liebherr. Free diagnosis with an approved repair.",
    images: ["/media/real/iogai-team-van.jpg"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${bricolage.variable} ${inter.variable} antialiased`}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <MotionRoot>{children}</MotionRoot>
        <MobileCTA />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
