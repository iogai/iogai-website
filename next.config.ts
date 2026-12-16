import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Hide the Next.js dev overlay badge (the floating "N"). Dev-only anyway;
  // never appears in a production build.
  devIndicators: false,

  // The old WordPress site's URLs are already indexed by Google (confirmed
  // via site:iogai.com 3 Sept 2026) - none of these paths exist on the new
  // Next.js site, so without a redirect they'd 404 the moment Google
  // recrawls them, killing whatever ranking/link value they had. Mapped to
  // the closest real equivalent page rather than a blanket homepage dump.
  // igorogai.com (once its DNS points at this Vercel project) shows Igor's
  // personal page at its own root instead of forwarding to iogai.com.
  // igorogai.com is served by its own (separate) deployment — the personal site.
  // No host rewrite here, so /igor-ogai can safely redirect out to it without a loop.
  async rewrites() {
    return [];
  },

  async redirects() {
    return [
      // Cities outside the Orange County & Long Beach service area: old URLs go to the service-area list.
      { source: "/service-areas/:service/lakewood", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/cerritos", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/bellflower", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/downey", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/norwalk", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/artesia", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/la-mirada", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/compton", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/carson", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/torrance", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/redondo-beach", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/hermosa-beach", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/manhattan-beach", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/gardena", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/hawthorne", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/el-segundo", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/los-angeles", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/santa-monica", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/rancho-palos-verdes", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/palos-verdes-estates", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/rolling-hills-estates", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/beverly-hills", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/pacific-palisades", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/malibu", destination: "/service-areas", permanent: true },
      { source: "/service-areas/:service/rolling-hills", destination: "/service-areas", permanent: true },
      // Specialty services stay off public offer until scope and qualifications are verified.
      { source: "/service-areas/marine-mortuary-refrigeration/:city", destination: "/service-areas", permanent: false },
      // Medical/lab/beauty refrigeration held off public offer pending written BHGS scope confirmation (temporary).
      { source: "/medical-lab-beauty-refrigeration", destination: "/", permanent: false },
      // One personal brand home: the founder's story lives on the blue igorogai.com.
      // Consolidates the duplicate black/gold founder page and passes link equity to the new domain.
      { source: "/igor-ogai", destination: "https://igorogai.com", permanent: false },
      { source: "/igor", destination: "https://igorogai.com", permanent: false },
      // Hiring is closed: the old careers page points home so no link breaks.
      { source: "/careers", destination: "/", permanent: false },
      { source: "/about-us", destination: "/", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/cases", destination: "/", permanent: true },
      { source: "/author/admin", destination: "/", permanent: true },
      { source: "/privacy-policy", destination: "/privacy", permanent: true },
      { source: "/terms-and-conditions", destination: "/terms", permanent: true },
      { source: "/hvac-repair-case", destination: "/", permanent: true },
      // Google Ads final URL (Commercial Refrigeration ad) pointed here and 404'd.
      { source: "/commercial/ice-machines", destination: "/service-areas/commercial-refrigeration/huntington-beach", permanent: true },
      { source: "/commercial/:path*", destination: "/service-areas/commercial-refrigeration/huntington-beach", permanent: true },
      // Walk-in systems and HVAC need a CSLB contractor license (C-38 / C-20).
      // Until IOGAI holds one, those pages point to the plug-in equipment pages.
      // Walk-in links go to the IOGAI Google Maps profile (owner request, 15 Dec 2026).
      { source: "/repair/walk-in-cooler-not-cooling", destination: "https://maps.google.com/maps?cid=4798157204614235950", permanent: false },
      { source: "/repair/walk-in-freezer-not-freezing", destination: "https://maps.google.com/maps?cid=4798157204614235950", permanent: false },
      { source: "/service-areas/hvac-repair/:city", destination: "/service-areas/refrigerator-freezer-repair/:city", permanent: false },
      {
        source: "/refrigerator-service",
        destination: "/service-areas/refrigerator-freezer-repair/huntington-beach",
        permanent: true,
      },
      {
        source: "/commercial-refrigerator-service",
        destination: "/service-areas/commercial-refrigeration/huntington-beach",
        permanent: true,
      },
      {
        source: "/ice-maker-service",
        destination: "/service-areas/commercial-refrigeration/huntington-beach",
        permanent: true,
      },
      {
        source: "/walk-in-cooler-service",
        destination: "/service-areas/commercial-refrigeration/huntington-beach",
        permanent: true,
      },
      {
        source: "/restaurant-equipment-service",
        destination: "/maintenance-contracts",
        permanent: true,
      },
      {
        source: "/hvac-repair-service",
        destination: "/service-areas/refrigerator-freezer-repair/huntington-beach",
        permanent: true,
      },
      {
        source: "/marine-refrigerator-ac-service",
        destination: "/service-areas",
        permanent: true,
      },
      {
        source: "/mortuary-refrigerator-service",
        destination: "/service-areas",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
