// All copy in one place. Every fact here is sourced from iogai.com (live site,
// checked 2 Sept 2026) or the Google Business Profile the owner pasted in chat
// the same day. Nothing below is invented - see ../../context/proof/proof-inventory.md.

export const site = {
  brand: "IOGAI",
  suffix: "",
  domain: "iogai.com",
  phoneDisplay: "(424) 421-7771",
  phoneHref: "tel:+14244217771",
  email: "support@iogai.com",
  emailHref: "mailto:support@iogai.com",
  address: "517 Frankfort Ave, Huntington Beach, CA 92648",
  hours: "Open 24 hours, 7 days a week · Book online anytime",
  // State registration confirmed by the owner (BHGS / BEAR Major Appliance
  // Repair, status Clear, expires 31 Mar 2027). Shown so customers can verify.
  license: "CA Bureau of Household Goods & Services · Major Appliance Repair Reg. A50829",
  // Owner's own statement (2 Dec 2026). No certificate number shown.
  epa: "Owner EPA 608 Universal certified",
  // Scope of commercial work: plug-in equipment only (BHGS registration).
  // No walk-ins, remote or rooftop systems, or HVAC.
  scope: "Commercial work: all restaurant refrigeration",
  licenseHref:
    "https://search.dca.ca.gov/details/3900/A/50829/74c24905a98775ee65175f3b0bbdfcbf",
};

export const offer = {
  badge: "Free diagnosis with an approved repair",
  text: "Diagnosis is free when you approve the repair: the $100 home or $135 business visit is fully credited to it. Decline the repair and the visit is all you pay. Price approved in writing first. 90-day warranty.",
  cta: "Call (424) 421-7771",
};

// Real quarterly maintenance program, described verbatim by the owner
// 3 Sept 2026 - for restaurant chains and independent restaurants that
// contract IOGAI for ongoing service instead of one-off repair calls.
export const maintenance = {
  label: "Restaurant groups · 5+ locations",
  title: "One Contract for Every Location",
  intro:
    "For restaurant groups with five or more locations: one schedule, one point of contact and one invoice for every site. Priced for your portfolio after a walk-through. A single location? IOGAI Care Business is the simpler fit, from $159 per month.",
  schedule: [
    {
      k: "Every 3 months",
      v: "Full refrigeration and freezer maintenance visit, four times a year.",
    },
    {
      k: "Every 6 months",
      v: "Ice maker service.",
    },
    {
      k: "Once a year",
      v: "Filter replacement.",
    },
  ],
  includes: [
    "Condenser coil cleaning with chemical treatment",
    "Drain system cleaning and repair",
    "Electrical connection diagnostics",
    "Full equipment check at every technician visit",
  ],
  cta: "Request a portfolio quote",
};

// Marine (boat and yacht) refrigeration. Added 2 Dec 2026 as a new service
// line at the owner's request. Self-contained units only: no boat air
// conditioning, no built-in walk-ins. Dock call $169 approved by the owner (3 Dec 2026).
export const marine = {
  label: "Marine refrigeration · Newport Beach, Dana Point & Huntington Harbour",
  title: "Cold on Board. Handled at Your Slip.",
  intro:
    "Refrigerators, freezers and ice makers on boats and yachts, repaired at the dock in Newport Beach, Dana Point & Huntington Harbour. The same standard we bring to a Sub-Zero in a Newport home: we measure, we explain, and you approve the price before any work. Bring us the difficult ones: the unit with the part nobody stocks, the fault others couldn't find. One Standard: Perfect.",
  price:
    "Diagnosis is free when you approve the repair: the $169 dock call is fully credited to it. You receive a written price first. Decline the repair and the dock call is all you pay.",
  harbors: [
    "Newport Harbor · Lido · Balboa",
    "Dana Point Harbor",
    "Huntington Harbour · Sunset Aquatic",
  ],
  equipment: [
    { k: "Refrigerators and freezers", v: "12V/24V DC and AC/DC units, drawer and front-opening, galley and cockpit." },
    { k: "Ice makers", v: "Marine and undercounter ice makers that stop making ice, leak or run warm." },
    { k: "Compressor systems", v: "Self-contained 12V/24V units with Secop (Danfoss) BD-type compressors and electronic control modules, read by their fault codes." },
    { k: "Power and airflow", v: "Voltage drop, fuses, corroded terminals, condenser fans and ventilation that starve a fridge of power or air." },
  ],
  brands: ["Dometic", "Norcold", "Isotherm", "Vitrifrigo", "U-Line", "Nova Kool"],
  steps: [
    "Call or text a photo of the unit and its label.",
    "A technician meets you at the slip in a scheduled 2-hour window.",
    "Diagnosis, then a written price. Work starts only on your approval.",
    "90 days on parts and labor.",
  ],
  scope:
    "Self-contained refrigeration only. We do not service boat air conditioning or built-in walk-in systems.",
  cta: "Book a dock call",
};

// ONE PLACE for the Google review count. Change it here and every page,
// the structured data (layout.tsx) and Igor's page update together.
// public/llms.txt is static text: update the two numbers there too.
// Google is the only platform with a verified count right now (Yelp shows 5.0 / 7 reviews,
// but that count wasn't in the source pasted - left off rather than guessed).
export const rating = { value: "5.0", count: "148", source: "Google" };

export const nav = {
  top: [
    { label: "Repairs", href: "/repair" },
    { label: "Care Plans", href: "/#care" },
    { label: "Marine", href: "/marine-refrigeration" },
    { label: "Reviews", href: "/#testimonials" },
  ],
  links: [
    { label: "Repairs", href: "/repair" },
    { label: "Care Plans", href: "/#care" },
    { label: "Marine", href: "/marine-refrigeration" },
    { label: "Service Areas", href: "/service-areas" },
    { label: "How it works", href: "/#process" },
    { label: "Reviews", href: "/#testimonials" },
    { label: "FAQ", href: "/#faq" },
  ],
  cta: "Book a Repair",
};

export const hero = {
  eyebrow: "Orange County & Long Beach",
  title: ["High-End & Commercial", "Refrigeration Repair"],
  sub: "When the cold stops, everything waits. We repair Sub-Zero, Viking, Thermador, Liebherr and Miele in your home, and keep ice machines and kitchen refrigeration running for local businesses. Owner-led: the owner's name stands behind every job.",
  ctaPrimary: "Book a Repair",
  ctaSecondary: "Call (424) 421-7771",
};

// First-screen video slides: one title, body of two lines at most.
// Kept separate from services.items, whose long text feeds the service pages.
export const heroSlides = [
  { name: "Built-In & High-End Refrigerators", body: "Sub-Zero, Viking, Thermador, Miele, Monogram and Liebherr. Repaired with care." },
  { name: "Ice Machines", body: "Hoshizaki, Manitowoc, Scotsman, Ice-O-Matic and Follett. Back to making ice." },
  { name: "Yacht & Boat Refrigeration", body: "Refrigerators, freezers and ice makers on board. Repaired at your dock." },
  { name: "Medical & Beauty Refrigeration", body: "Refrigerators and freezers for pharmacies, labs, clinics, salons and spas." },
  { name: "Restaurant Refrigeration", body: "Walk-in coolers and freezers, reach-ins, prep tables, bar and wine coolers." },
];

export const advantages = {
  label: "Our advantages",
  title: "Experienced hands for the refrigeration you depend on",
  stats: [
    { value: "2012", unit: "", caption: "Since 2012. One craft. Hands-on refrigeration — Igor Ogai" },
    { value: "5.0", unit: "/5", caption: `Average rating from ${rating.count} Google reviews` },
    { value: "2", unit: "-hour", caption: "Arrival window you choose. Request online any hour; we confirm your window by phone or text." },
  ],
};

export const guarantees = {
  label: "The IOGAI Promise",
  title: "One Standard: Perfect.",
  intro:
    "You approve the price before any work. If a repair we made fails within the warranty, we fix it: parts and labor free for 90 days. That is the IOGAI Promise.",
  items: [
    { k: "Swift response", v: "Call or text us with your equipment issue. We confirm technician availability before scheduling your visit." },
    { k: "Clear repair estimates", v: "Diagnosis comes first. Review the scope and price before approving a repair." },
    { k: "Written warranty", v: "Every completed repair is covered: 90 days on parts and labor, in writing on your invoice." },
    { k: "Urgent commercial service", v: "Equipment warming up? Call to check the soonest technician availability. We confirm the arrival window and pricing before dispatch." },
  ],
};

// The old CoolFix "brands we service" section named AC brands the business
// doesn't actually work on. Replaced with the real service categories from
// iogai.com's own sitemap instead of guessing at brand relationships.
// Google Business Profile lists IOGAI's category as general Appliance
// Repair Service (washers, dryers, ovens, dishwashers) alongside
// refrigeration - confirmed real by the owner 5 Sept 2026, added here
// without touching the refrigeration specialist
// positioning the rest of the site is built around.
// Plug-in medical and beauty refrigeration added 8 Dec 2026 at the owner's request.
// Plug-in units only, same scope rule as commercial work. No medical-device
// certification or manufacturer authorization is claimed.
export const brands = {
  label: "What we service",
  note: "Home and commercial refrigeration, ice makers, and plug-in medical and beauty refrigeration — tell us your equipment type and the problem.",
  names: [
    "Refrigerators",
    "Built-In & High-End Refrigerators",
    "Commercial Refrigeration",
    "Walk-In Coolers & Freezers",
    "Reach-In Coolers",
    "Freezers",
    "Ice Makers",
    "Restaurant Refrigeration",
    "Medical & Lab Refrigerators",
    "Beauty & Salon Refrigerators",
  ],
};

export const services = {
  label: "Our services",
  title: "Repair & Maintenance Services",
  intro:
    "From a warm Sub-Zero to an ice machine that stopped mid-shift, we handle it. Explore the repair and maintenance services IOGAI offers across Orange County and Long Beach.",
  items: [
    {
      no: "01",
      slug: "built-in-high-end-appliance-repair",
      name: "Built-In & High-End Refrigerator Repair",
      titleName: "High-End Refrigerator Repair",
      body: "Sub-Zero, Viking, Thermador, Miele, Monogram, Liebherr and other luxury built-ins — refrigerators, freezers, wine coolers and ice makers — repaired with care by refrigeration specialists.",
      image: "/media/real/svc-specialty.jpg",
    },
    {
      no: "02",
      slug: "commercial-refrigeration",
      name: "Commercial Refrigeration & Restaurant Equipment",
      titleName: "Commercial Refrigeration",
      body: "All restaurant refrigeration: ice machines (Hoshizaki, Manitowoc, Scotsman, Ice-O-Matic, Follett), walk-in coolers and freezers, reach-in and undercounter refrigerators and freezers, glass door merchandisers, prep tables, bar coolers, wine coolers, display cases and refrigerated vending machines from True, Turbo Air, Atosa, Beverage-Air, Traulsen, Delfield and Perlick, plus newer R290 units from Dukers, Everest, Kratos, Maxx Cold and other imports — kept running for restaurants, bars and markets that can't afford downtime. Also medical and beauty refrigeration: pharmacy, lab and clinic refrigerators and freezers, and salon, spa and skincare fridges.",
      image: "/media/real/svc-commercial.jpg",
    },
    {
      no: "03",
      slug: "refrigerator-freezer-repair",
      name: "Refrigerator & Freezer Repair",
      // Short label for title tags - "Refrigerator & Freezer Repair in
      // [longest city]" blows past 60 chars; the full name still shows
      // in on-page copy.
      titleName: "Refrigerator Repair",
      body: "Residential and commercial refrigerators and freezers, diagnosed on site, with repair options and pricing explained before work begins.",
      image: "/media/real/svc-refrigerator.jpg",
    },
  ],
};

export const bookingUrl =
  "https://book.housecallpro.com/book/IOGAI---Refrigeration--Appliance-Repair-Service/a006141343ab4873908d442064b2ebc8?v2=true";

export const process = {
  label: "How it works",
  title: "From First Call to Running Again",
  intro:
    "Five clear steps, with the price agreed before any work begins.",
  steps: [
    { no: "01", href: "/#contact", name: "Contact us", body: "Call or book online. Tell us the equipment and the symptom." },
    { no: "02", href: bookingUrl, name: "Confirm your visit", body: "Pick a 2-hour arrival window: 8–10, 10–12, 12–2, 2–4 or 4–6. We text you when the technician is 30 minutes away." },
    { no: "03", href: "/#pricing", name: "Diagnosis & quote", body: "A technician diagnoses the issue and explains repair options and pricing for your approval." },
    { no: "04", href: "/#promise", name: "Approve & pay", body: "Work starts only after you approve the price. Secure payment, no surprises on the invoice." },
    { no: "05", href: "/care", name: "Back to normal", body: "Your equipment running again, with a written record of the work and the warranty on your invoice." },
  ],
};

// Real Google reviews, pasted by the owner from the Business Profile 2 Sept 2026.
// No reviewer names or locations were included in that paste, so none are shown
// here - inventing a name/city to match the CoolFix template would be exactly
// the kind of fabricated proof this project rules out.
export const testimonials = {
  label: "Testimonials",
  title: "What Our Clients Say",
  intro:
    `${rating.value} stars across ${rating.count} Google reviews. A few of them, word for word.`,
  items: [
    {
      quote: "Igor's company very good work, good price & great customer service!",
      name: "Google review",
      role: "Review on Google",
      image: "/media/real/svc-commercial.jpg",
    },
    {
      quote: "He was extremely prompt, reliable, and kind. He was able to solve the issue and made sure everything was functioning properly.",
      name: "Google review",
      role: "Review on Google",
      image: "/media/real/svc-refrigerator.jpg",
    },
    {
      quote: "He quickly diagnosed the issue, and had it fixed asap same day!",
      name: "Google review",
      role: "Review on Google",
      image: "/media/real/svc-icemaker.jpg",
    },
  ],
};

// Customer-facing service details, including owner-approved diagnostic prices
// and online intake anytime (updated 17 Nov 2026). Visits require confirmation.
export const faq = {
  label: "FAQ",
  title: "Frequently Asked Questions",
  intro:
    "A few of the things people ask us most. Can't find your answer? Give us a call.",
  items: [
    {
      q: "What types of equipment do you repair?",
      a: "We specialize in ice machines (Hoshizaki, Manitowoc, Scotsman), reach-in refrigerators and freezers, prep tables, bar coolers and refrigerated vending machines, home refrigerators and freezers, and high-end built-ins like Sub-Zero, Viking and Thermador. We also repair plug-in medical and beauty refrigeration: pharmacy, lab and clinic refrigerators and freezers, and salon, spa and skincare fridges. We repair all restaurant refrigeration. Igor Ogai, the owner, is EPA 608 Universal certified.",
    },
    {
      q: "Do you offer emergency repair services?",
      a: "For urgent commercial refrigeration problems, call (424) 421-7771 so we can check the soonest available technician. We answer calls 24 hours a day, 7 days a week. Book online anytime and we'll get back to you shortly. Emergency and after-hours visits depend on technician availability; we confirm the arrival window and any additional charges before dispatch.",
    },
    {
      q: "How much is the service call?",
      a: "Diagnosis is free when you approve the repair. The visit is $100 for homes and $135 for businesses, and it is fully credited to your approved repair. Repairs are quoted separately for your approval before work begins. Any additional diagnostic or access work requires your approval first. If you decide not to repair, the service call is all you pay.",
    },
    {
      q: "Do you offer maintenance plans?",
      a: "Yes, IOGAI Care. Care Home & Rental: $119 per home visit for one refrigerator (each additional refrigerator or freezer +$95, wine cooler +$75), or $119 per rental unit turnover check, nothing to pay when you book, you pay after the visit, no annual fee. Care Business: for restaurants and other businesses, priced by your units ($29 per cooler, $39 undercounter ice machine, $59 ice machine with bin), minimum $159 per month per location, monthly or yearly paid ahead at 10% less. Care Marine: $169 per dock visit for the first refrigeration unit, each extra unit +$95 on the same visit, no annual fee. Details at iogai.com/care.",
    },
    {
      q: "Is my requested time the technician's arrival time?",
      a: "Choose a 2-hour arrival window: 8–10 AM, 10 AM–12 PM, 12–2 PM, 2–4 PM or 4–6 PM. Your technician texts you 30 minutes before arrival, so you don't have to wait by the door. Same-day visits when a technician is available.",
    },
    {
      q: "Can you service my equipment?",
      a: "Send the equipment type, brand, model, and ZIP code. We will confirm whether we can accept the work before scheduling.",
    },
    {
      q: "Do you provide a warranty for your services?",
      a: "Yes. Every completed repair is covered for 90 days on parts and labor, in writing on your invoice.",
    },
  ],
};

export const closing = {
  eyebrow: "Ready when you are",
  title: ["We'll Take It", "From Here."],
  sub: "High-end appliance and refrigeration repair across Orange County and Long Beach. Same-day visits when a technician is available.",
  ctaPrimary: "Book a Repair",
  ctaSecondary: "Call (424) 421-7771",
};

export const contact = {
  label: "Request service online",
  title: "Request a service call",
  intro:
    "Book online anytime. We'll get back to you shortly to confirm your arrival window. Urgent problem at a business? Call us now.",
  serviceStep: {
    heading: "What do you need help with?",
    options: [
      { id: "repair", label: "Refrigerator Repair", note: "Built-in & high-end refrigerators, freezers, wine coolers and ice makers." },
      { id: "commercial", label: "Commercial", note: "Ice machine, reach-in, prep table, bar cooler, medical or beauty fridge" },
      { id: "other", label: "Something else", note: "Tell us the equipment and we will confirm" },
    ],
  },
  detailStep: {
    heading: "Tell us a little more",
    messageLabel: "What's happening?",
    messagePlaceholder: "It stopped cooling last night, making a rattling sound…",
    photoLabel: "Add a photo of the unit (optional)",
    photoHint: "A quick photo helps us arrive with the right parts.",
    photoCta: "Choose photo",
  },
  contactStep: {
    heading: "Where should we reach you?",
    firstName: "First name",
    lastName: "Last name",
    phone: "Phone",
    email: "Email",
    address: "Service address",
    consent: "We'll only use these to confirm and schedule your service.",
  },
  textUs: {
    label: "Prefer to text?",
    cta: "Text us a photo",
    prefill:
      "Hi IOGAI, I have equipment that needs repair. Here's what's going on: ",
  },
  steps: ["Service", "Details", "Your info"],
  back: "Back",
  next: "Continue",
  submit: "Request Service",
  submitting: "Sending…",
  success: "Received. We'll call to confirm your visit shortly.",
  error: "Something went wrong. Please call or email us directly.",
  directLabel: "Or reach us directly",
};

export const footer = {
  tagline: "You read this far - might as well book that repair.",
  newsletter: {
    label: "Newsletter",
    blurb: "Seasonal tips and the occasional offer. No spam.",
    placeholderName: "Your name",
    placeholderEmail: "you@email.com",
    cta: "Sign Up",
  },
  columns: [
    {
      title: "Quick links",
      links: [
        { label: "Repair Problems", href: "/repair" },
        { label: "IOGAI Care Plans", href: "/care" },
        { label: "How it works", href: "/#process" },
        { label: "Reviews", href: "/#testimonials" },
        { label: "FAQ", href: "/#faq" },
        { label: "Service Areas", href: "/service-areas" },
        { label: "Restaurant Groups", href: "/maintenance-contracts" },
        { label: "Marine Refrigeration", href: "/marine-refrigeration" },
      ],
    },
    {
      title: "Social",
      links: [
        { label: "Instagram", href: "https://www.instagram.com/iogai.services" },
        { label: "Facebook", href: "https://www.facebook.com/ogai.frost" },
        { label: "YouTube", href: "https://www.youtube.com/@iogai.services" },
        { label: "TikTok", href: "https://www.tiktok.com/@iogai.services" },
        { label: "Find us on Yelp", href: "https://www.yelp.com/biz/iogai-refrigeration-huntington-beach" },
        { label: "Thumbtack", href: "https://www.thumbtack.com/ca/huntington-beach/appliance-repair/iogai-appliance-refrigeration-repair-service/service/499058102966788108" },
      ],
    },
  ],
  legal: `© ${new Date().getFullYear()} IOGAI. All rights reserved.`,
  legalLinks: [
    { label: "Founder: Igor Ogai", href: "https://igorogai.com" },
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms of Service", href: "/terms" },
  ],
};
