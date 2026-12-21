// Equipment brands IOGAI actually services, confirmed by the owner (commercial
// list 3 Sept 2026; luxury built-ins per the owner's High-End service copy,
// Nov 2026; Manitowoc/Scotsman ice machines per the Commercial service copy).
// No manufacturer certification or authorization is claimed - just repair
// capability. Do not add a brand without the same kind of confirmation.
// Dec 6, 2026: owner confirmed IOGAI services all high-end built-in brands
// (Gaggenau, Bosch Benchmark, JennAir, Fisher & Paykel, Dacor, Liebherr,
// BlueStar, Signature Kitchen Suite).

export type Brand = {
  slug: string;
  name: string;
  blurb: string;
  kind: "commercial" | "residential";
};

export const brands: Brand[] = [
  {
    slug: "hoshizaki",
    name: "Hoshizaki",
    blurb: "ice machines, reach-in refrigerators and freezers, and glass-door merchandisers.",
    kind: "commercial",
  },
  {
    slug: "true",
    name: "True",
    blurb: "reach-in and glass-door refrigerators, freezers, and beverage/wine coolers.",
    kind: "commercial",
  },
  {
    slug: "atosa",
    name: "Atosa",
    blurb: "commercial refrigerators, freezers, and glass-door merchandisers.",
    kind: "commercial",
  },
  {
    slug: "traulsen",
    name: "Traulsen",
    blurb: "reach-in and glass-door refrigerators, freezers, and shock freezers.",
    kind: "commercial",
  },
  {
    slug: "beverage-air",
    name: "Beverage-Air",
    blurb: "reach-in refrigerators, freezers, and beverage/wine coolers.",
    kind: "commercial",
  },
  {
    slug: "manitowoc",
    name: "Manitowoc",
    blurb: "ice machines — water fill, harvest and freeze-cycle problems, sensors and controls.",
    kind: "commercial",
  },
  {
    slug: "scotsman",
    name: "Scotsman",
    blurb: "ice machines and nugget/flake ice makers — no ice, slow ice, leaks and controls.",
    kind: "commercial",
  },
  {
    slug: "sub-zero",
    name: "Sub-Zero",
    blurb: "built-in and integrated refrigerators, freezers and wine storage — warm compartments, frost build-up, ice makers, sealed-system and control problems.",
    kind: "residential",
  },
  {
    slug: "viking",
    name: "Viking",
    blurb: "built-in refrigerators, freezers and wine storage.",
    kind: "residential",
  },
  {
    slug: "thermador",
    name: "Thermador",
    blurb: "Freedom column refrigerators, freezers and wine columns.",
    kind: "residential",
  },
  {
    slug: "miele",
    name: "Miele",
    blurb: "built-in refrigerators, freezers and wine coolers.",
    kind: "residential",
  },
  {
    slug: "monogram",
    name: "Monogram",
    blurb: "built-in refrigerators, freezers and wine reserves.",
    kind: "residential",
  },
  {
    slug: "gaggenau",
    name: "Gaggenau",
    blurb: "built-in refrigerators, freezers and wine climate cabinets.",
    kind: "residential",
  },
  {
    slug: "bosch-benchmark",
    name: "Bosch Benchmark",
    blurb: "built-in refrigerators and freezers.",
    kind: "residential",
  },
  {
    slug: "jennair",
    name: "JennAir",
    blurb: "built-in column refrigerators, freezers and wine columns.",
    kind: "residential",
  },
  {
    slug: "fisher-paykel",
    name: "Fisher & Paykel",
    blurb: "integrated refrigerators, freezers and column refrigeration.",
    kind: "residential",
  },
  {
    slug: "dacor",
    name: "Dacor",
    blurb: "built-in column refrigerators, freezers and wine columns.",
    kind: "residential",
  },
  {
    slug: "liebherr",
    name: "Liebherr",
    blurb: "built-in and freestanding refrigerators, freezers and wine cabinets.",
    kind: "residential",
  },
  {
    slug: "bluestar",
    name: "BlueStar",
    blurb: "built-in refrigerators and freezers.",
    kind: "residential",
  },
  {
    slug: "signature-kitchen-suite",
    name: "Signature Kitchen Suite",
    blurb: "built-in column refrigerators, freezers and wine columns.",
    kind: "residential",
  },
];

export function findBrand(slug: string): Brand | undefined {
  return brands.find((b) => b.slug === slug);
}
