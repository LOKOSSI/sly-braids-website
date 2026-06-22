/**
 * ============================================================
 *  SLY BRAIDS — Business Data
 *  ============================================================
 *  This is the SINGLE SOURCE OF TRUTH for all editable
 *  business information. To update prices, hours, services,
 *  contact info, or gallery images — ONLY EDIT THIS FILE.
 *  No other component needs to be touched.
 * ============================================================
 */

// ─── Types ────────────────────────────────────────────────────────────────────

export type Service = {
  id: string;
  name: string;
  description: string;
  priceFrom: number;
  priceTo?: number;
  duration: string; // e.g. "3–5 hours"
  category: ServiceCategory;
  featured?: boolean;
};

export type ServiceCategory =
  | "Box Braids"
  | "Knotless Braids"
  | "Twists"
  | "Cornrows"
  | "Locs"
  | "Natural Styles";

export type DayHours = {
  open: string;   // e.g. "9:00 AM" | "Closed"
  close?: string; // e.g. "7:00 PM" — omit when closed
  closed?: boolean;
};

export type GalleryImage = {
  id: string;
  src: string;      // path relative to /public — e.g. "/gallery/box-braids-1.jpg"
  alt: string;
  style: string;    // display label shown in gallery
  featured?: boolean;
};

export type Testimonial = {
  id: string;
  name: string;
  rating: 1 | 2 | 3 | 4 | 5;
  text: string;
  date: string;     // human-readable, e.g. "May 2025"
  style?: string;   // hair style they got
};

// Full detailed pricing menu (used on the Services page).
// "size-table" — price varies by braid size (columns) and length (rows)
// "simple-table" — price varies by length only
// "list" — flat list of label + price/price range
// `tid` / `tids` are Trendit styleDetailId values — used to deep-link
// straight to that exact style on the Trendit booking page via
// `?services=<tid>`. See getBookingUrl() below.
export type PricingSizeTable = {
  id: string;
  title: string;
  note?: string;
  type: "size-table";
  sizes: string[];
  rows: { length: string; prices: number[]; tids: number[] }[];
};

export type PricingSimpleTable = {
  id: string;
  title: string;
  note?: string;
  type: "simple-table";
  rows: { length: string; price: number; tid: number }[];
};

export type PricingList = {
  id: string;
  title: string;
  note?: string;
  type: "list";
  items: { label: string; price: string; tid: number }[];
};

export type PricingCategory = PricingSizeTable | PricingSimpleTable | PricingList;

// ─── Contact & Links ──────────────────────────────────────────────────────────

export const business = {
  name: "SLY BRAIDS",
  tagline: "Crown Your Beauty. Own Your Style.",
  description:
    "Professional African hair braiding in a welcoming, comfortable environment. Specializing in box braids, knotless braids, twists, cornrows, and more — crafted with care and precision.",

  // ── Contact ──────────────────────────────────────────────────────────────
  address: {
    street: "3030 Edward Dr",
    city: "Conyers",
    state: "GA",
    zip: "30013",
    googleMapsLink: "https://www.google.com/maps/search/3030+Edward+Dr,+Conyers,+GA+30013",
  },
  phone: "(470) 998-9319",
  email: "booking@slybraidsexpert.com",

  // ── Booking & Business Profile ────────────────────────────────────────────
  bookingLink: "https://trenditapp.com/booking/Sly-Braids-A00000629",
  googleBusinessLink: "https://share.google/Q9YDsjPsMPnlhQv4W",

  // ── Social Media ─────────────────────────────────────────────────────────
  social: {
    instagram: "",   // ← UPDATE: e.g. "https://instagram.com/slybraids"
    facebook: "",    // ← UPDATE: e.g. "https://facebook.com/slybraids"
    tiktok: "",      // ← UPDATE: e.g. "https://tiktok.com/@slybraids"
  },

  // ── Hours ────────────────────────────────────────────────────────────────
  hours: {
    monday:    { open: "10:00 AM", close: "9:00 PM" } as DayHours,
    tuesday:   { open: "10:00 AM", close: "9:00 PM" } as DayHours,
    wednesday: { open: "10:00 AM", close: "9:00 PM" } as DayHours,
    thursday:  { open: "10:00 AM", close: "9:00 PM" } as DayHours,
    friday:    { open: "10:00 AM", close: "9:00 PM" } as DayHours,
    saturday:  { open: "10:00 AM", close: "5:00 PM" } as DayHours,
    sunday:    { closed: true, open: "Closed" } as DayHours,
  },
  hoursNote: "Last appointment accepted at 5:00 PM. Early appointments (before 10:00 AM) available for an additional $100.",

  // ─── Services (homepage "Popular Services" preview) ────────────────────────
  // Price is in USD. priceFrom is minimum; priceTo is maximum (if range applies).
  // Full detailed menu with sizes/lengths lives in `pricingMenu` below.
  services: [
    {
      id: "knotless-braids",
      name: "Knotless Braids",
      description:
        "Our most popular style. Lightweight, natural-looking knotless braids with no tension at the root. Hair included.",
      priceFrom: 200,
      priceTo: 360,
      duration: "4–8 hours",
      category: "Knotless Braids",
      featured: true,
    },
    {
      id: "boho-knotless-braids",
      name: "Boho Knotless Braids",
      description:
        "Knotless braids finished with soft curly ends for an effortless, bohemian look. Client provides curly human hair.",
      priceFrom: 220,
      priceTo: 450,
      duration: "5–9 hours",
      category: "Knotless Braids",
      featured: true,
    },
    {
      id: "box-braids",
      name: "Box Braids",
      description:
        "Classic box braids — a timeless protective style that lasts 6–8 weeks. Hair included.",
      priceFrom: 220,
      priceTo: 300,
      duration: "4–6 hours",
      category: "Box Braids",
      featured: true,
    },
    {
      id: "small-box-braids",
      name: "Small Box Braids",
      description:
        "Fine, detailed box braids for maximum length retention and style versatility. Hair included.",
      priceFrom: 270,
      priceTo: 500,
      duration: "6–9 hours",
      category: "Box Braids",
    },
    {
      id: "senegalese-twists",
      name: "Senegalese Twists",
      description:
        "Silky, smooth Senegalese twists that give a sophisticated, polished finish.",
      priceFrom: 250,
      priceTo: 350,
      duration: "4–6 hours",
      category: "Twists",
      featured: true,
    },
    {
      id: "passion-spring-twists",
      name: "Passion / Spring Twists",
      description:
        "Bohemian twists with a textured, natural curl pattern at the ends.",
      priceFrom: 250,
      priceTo: 350,
      duration: "4–6 hours",
      category: "Twists",
    },
    {
      id: "cornrows",
      name: "Cornrows",
      description:
        "Classic to custom cornrow patterns — clean, neat, and long-lasting.",
      priceFrom: 50,
      priceTo: 300,
      duration: "1–3 hours",
      category: "Cornrows",
    },
    {
      id: "faux-locs",
      name: "Butterfly / Faux Locs",
      description:
        "Beautiful distressed or soft faux locs for a bohemian, earthy look.",
      priceFrom: 200,
      priceTo: 300,
      duration: "5–8 hours",
      category: "Locs",
    },
  ] as Service[],

  // ─── Full Pricing Menu (Services page) ─────────────────────────────────────
  // `tid`/`tids` map each row/cell to its exact style on the Trendit booking
  // system, so clicking a price deep-links straight to that specific style.
  pricingMenu: [
    {
      id: "knotless-braids",
      title: "Knotless Braids",
      note: "Hair Included",
      type: "size-table",
      sizes: ["Medium", "Smedium", "Small"],
      rows: [
        { length: "Shoulder Length", prices: [200, 230, 260], tids: [808568, 1363906, 1363902] },
        { length: "Mid Back",        prices: [220, 250, 280], tids: [477018, 1363904, 477959] },
        { length: "Waist Length",    prices: [250, 280, 310], tids: [477020, 1363908, 477961] },
        { length: "Butt Length",     prices: [300, 310, 360], tids: [477022, 1207894, 1363910] },
      ],
    },
    {
      id: "boho-knotless-braids",
      title: "Boho Knotless Braids",
      note: "Curly Human Hair Provided By Client",
      type: "size-table",
      sizes: ["Medium", "Smedium", "Small"],
      rows: [
        { length: "Shoulder Length (Light)", prices: [220, 220, 220], tids: [1831418, 1831418, 1831418] },
        { length: "Shoulder Length (Full)",  prices: [250, 250, 250], tids: [1363912, 1363912, 1363912] },
        { length: "Mid Back",                prices: [270, 300, 330], tids: [477965, 1363914, 554131] },
        { length: "Waist Length",            prices: [300, 330, 360], tids: [554127, 1363919, 554133] },
        { length: "Butt Length",             prices: [350, 380, 450], tids: [554129, 1363921, 1183762] },
      ],
    },
    {
      id: "box-braids",
      title: "Box Braids",
      note: "Hair Included",
      type: "simple-table",
      rows: [
        { length: "Mid Back",     price: 220, tid: 222135 },
        { length: "Waist Length", price: 250, tid: 554149 },
        { length: "Butt Length",  price: 300, tid: 554151 },
      ],
    },
    {
      id: "small-box-braids",
      title: "Small Box Braids",
      note: "Hair Included",
      type: "simple-table",
      rows: [
        { length: "Mid Back",     price: 270, tid: 562954 },
        { length: "Waist Length", price: 350, tid: 562956 },
        { length: "Butt Length",  price: 500, tid: 562958 },
      ],
    },
    {
      id: "twist-styles",
      title: "Twist Styles",
      type: "list",
      items: [
        { label: "Senegalese Twist (Mid Back)",     price: "$250",         tid: 222432 },
        { label: "Senegalese Twist (Waist Length)", price: "$300",         tid: 554139 },
        { label: "Senegalese Twist (Butt Length)",  price: "$350",         tid: 554141 },
        { label: "Passion Twist / Spring Twist",    price: "$250 – $350",  tid: 833244 },
        { label: "Knotless Twist",                  price: "$250 – $600",  tid: 1798730 },
        { label: "Kinky Twist",                      price: "$250 – $450", tid: 627443 },
        { label: "Natural Hair Twist",               price: "$120 – $220", tid: 1531816 },
        { label: "2 Strand Twist",                   price: "$100 – $200", tid: 1471018 },
      ],
    },
    {
      id: "mens-services",
      title: "Men's Services",
      type: "list",
      items: [
        { label: "Cornrows",         price: "$50 – $300",  tid: 222434 },
        { label: "Men's Box Braids", price: "$100 – $150", tid: 652287 },
      ],
    },
    {
      id: "loc-services",
      title: "Loc Services",
      type: "list",
      items: [
        { label: "Loc Retwist",                price: "$60 – $150",     tid: 757853 },
        { label: "Loc Double Strand Twist",    price: "$120 – $250",    tid: 757858 },
        { label: "Interlocks",                 price: "$150 – $250",    tid: 913535 },
        { label: "Dread Interlocks",           price: "$100 – $300",    tid: 794995 },
        { label: "Crochet Locs / Braids",      price: "$100 – $350",    tid: 222440 },
        { label: "Butterfly Locs / Faux Locs", price: "$200 – $300",    tid: 222131 },
        { label: "Micro Loc Extensions",       price: "$500 – $1,500",  tid: 1121444 },
      ],
    },
    {
      id: "extensions-weaves",
      title: "Extensions & Weaves",
      type: "list",
      items: [
        { label: "Sew-In", price: "$130 – $160", tid: 652289 },
      ],
    },
    {
      id: "maintenance-services",
      title: "Maintenance Services",
      type: "list",
      items: [
        { label: "Touch Up",              price: "$100 – $500", tid: 1126463 },
        { label: "Take Down Braids",      price: "$50 – $100",  tid: 222166 },
        { label: "Take Down Faux Locs",   price: "$70 – $150",  tid: 554165 },
        { label: "Early Appointment Fee", price: "$100",        tid: 1633274 },
      ],
    },
  ] as PricingCategory[],

  importantInfo: [
    "Hair included for Knotless Braids and most Box Braid styles.",
    "Curly human hair required for Boho Knotless styles.",
    "Color mixing may require additional charges.",
    "A deposit is required to secure your appointment.",
    "Early morning appointments available upon request for an additional $100.",
  ],

  // ─── Gallery ──────────────────────────────────────────────────────────────
  gallery: [
    {
      id: "g1",
      src: "/gallery/knotless-long-wavy-2.png",
      alt: "Long black knotless braids with full wavy curly ends — back view",
      style: "Knotless Braids",
      featured: true,
    },
    {
      id: "g2",
      src: "/gallery/knotless-bob-gray-front.png",
      alt: "Gray silver knotless bob braids — front three-quarter view in salon",
      style: "Knotless Bob",
      featured: true,
    },
    {
      id: "g3",
      src: "/gallery/faux-locs-burgundy.png",
      alt: "Burgundy distressed faux locs in half-up style — back view",
      style: "Faux Locs",
      featured: true,
    },
    {
      id: "g4",
      src: "/gallery/senegalese-twists-ombre.png",
      alt: "Long dark brown ombre Senegalese twists with curly ends — back view",
      style: "Senegalese Twists",
      featured: true,
    },
    {
      id: "g5",
      src: "/gallery/box-braids-clean-parts.png",
      alt: "Long black box braids with clean geometric parting — back view",
      style: "Box Braids",
      featured: true,
    },
    {
      id: "g6",
      src: "/gallery/crochet-braids-honey-updo.png",
      alt: "Honey caramel crochet braids in half-up style with curly ends — side view",
      style: "Crochet Braids",
      featured: true,
    },
    {
      id: "g7",
      src: "/gallery/knotless-bob-gray-cape.png",
      alt: "Gray silver knotless bob braids with SLY BRAIDS cape — side view in salon",
      style: "Knotless Bob",
    },
    {
      id: "g8",
      src: "/gallery/box-braids-long-held-up.png",
      alt: "Long black knotless braids with wavy ends held up — hip length back view",
      style: "Knotless Braids",
    },
    {
      id: "g9",
      src: "/gallery/knotless-long-wavy-1.png",
      alt: "Long black knotless braids with wavy curly ends — mid-back length",
      style: "Knotless Braids",
    },
    {
      id: "g10",
      src: "/gallery/knotless-medium-curly-ends.png",
      alt: "Medium length black knotless braids with curly wavy ends — back view",
      style: "Knotless Braids",
    },
    {
      id: "g11",
      src: "/gallery/passion-twists-bob-black.png",
      alt: "Short black passion twists with curly ends — back view",
      style: "Passion Twists",
    },
    {
      id: "g12",
      src: "/gallery/spring-twists-bob.png",
      alt: "Short black spring twists bob — back view in salon",
      style: "Spring Twists",
    },
    {
      id: "g13",
      src: "/gallery/loc-twists-coils-1.png",
      alt: "Short black kinky coil twists with diagonal design pattern — top view",
      style: "Loc Twists",
    },
    {
      id: "g14",
      src: "/gallery/loc-twists-coils-2.png",
      alt: "Short black kinky coil starter locs — top view",
      style: "Loc Twists",
    },
    {
      id: "g15",
      src: "/gallery/knotless-gray-long-side.png",
      alt: "Long gray silver knotless braids — side profile view",
      style: "Knotless Braids",
    },
    {
      id: "g16",
      src: "/gallery/salon-stylist.png",
      alt: "Stylist Sly working on client wearing SLY BRAIDS cape — salon interior",
      style: "Behind the Scenes",
    },
  ] as GalleryImage[],

  // ─── Testimonials ─────────────────────────────────────────────────────────
  testimonials: [
    {
      id: "t1",
      name: "Amara J.",
      rating: 5,
      text: "Absolutely in love with my knotless braids! Sly took her time, was so gentle with my edges, and the result was stunning. I get compliments everywhere I go. Will definitely be coming back!",
      date: "April 2025",
      style: "Knotless Braids",
    },
    {
      id: "t2",
      name: "Destiny M.",
      rating: 5,
      text: "Best braider I've ever been to. My Senegalese twists lasted over 2 months and still looked fresh. The salon is clean, welcoming, and she really listens to what you want.",
      date: "March 2025",
      style: "Senegalese Twists",
    },
    {
      id: "t3",
      name: "Kezia T.",
      rating: 5,
      text: "I came in for passion twists and left feeling like royalty. Sly is a true artist — professional, fast, and skilled. Booking online was super easy too!",
      date: "May 2025",
      style: "Passion Twists",
    },
    {
      id: "t4",
      name: "Briana L.",
      rating: 5,
      text: "She did my daughter's box braids and they were perfect. Not too tight, super neat, and the price was very fair. We won't go anywhere else for braids.",
      date: "February 2025",
      style: "Box Braids",
    },
  ] as Testimonial[],

  // ─── About ────────────────────────────────────────────────────────────────
  about: {
    story:
      "SLY BRAIDS was founded with one mission: to make every client feel beautiful, confident, and cared for. With years of experience in African hair braiding, we specialize in protective styles that honor your natural hair and elevate your look.",
    mission:
      "We believe hair is an expression of identity and culture. Every braid tells a story. Our mission is to tell yours beautifully.",
    stylistName: "Sly",
    yearsExperience: 5,                      // ← UPDATE
    specialties: [
      "Knotless Box Braids",
      "Senegalese Twists",
      "Passion Twists",
      "Protective Styles",
      "Natural Hair Care",
    ],
    values: [
      { icon: "✨", label: "Precision", description: "Every braid placed with care and intention." },
      { icon: "💆🏾", label: "Comfort", description: "Gentle technique — no unnecessary tension or pain." },
      { icon: "🕐", label: "Punctuality", description: "We respect your time. Appointments start on schedule." },
      { icon: "🌿", label: "Hair Health", description: "We protect your natural hair while creating beautiful styles." },
    ],
  },
} as const;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** Returns only featured services (for homepage preview) */
export function getFeaturedServices(): Service[] {
  return (business.services as readonly Service[]).filter((s) => s.featured);
}

/** Returns only featured gallery images */
export function getFeaturedGallery(): GalleryImage[] {
  return (business.gallery as readonly GalleryImage[]).filter((g) => g.featured);
}

/** Formats a price range: "$180" or "$180–$220" */
export function formatPrice(service: Service): string {
  if (!service.priceTo || service.priceTo === service.priceFrom) {
    return `$${service.priceFrom}`;
  }
  return `$${service.priceFrom}–$${service.priceTo}`;
}

/** Formats a day's hours for display */
export function formatHours(day: DayHours): string {
  if (day.closed) return "Closed";
  return `${day.open} – ${day.close}`;
}

/** Deep-links straight to a specific style on the Trendit booking page */
export function getBookingUrl(tid: number): string {
  return `${business.bookingLink}?services=${tid}`;
}
