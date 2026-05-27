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
    monday:    { closed: true,  open: "Closed" } as DayHours,
    tuesday:   { open: "9:00 AM",  close: "7:00 PM" } as DayHours,
    wednesday: { open: "9:00 AM",  close: "7:00 PM" } as DayHours,
    thursday:  { open: "9:00 AM",  close: "7:00 PM" } as DayHours,
    friday:    { open: "9:00 AM",  close: "7:00 PM" } as DayHours,
    saturday:  { open: "8:00 AM",  close: "7:00 PM" } as DayHours,
    sunday:    { open: "10:00 AM", close: "5:00 PM" } as DayHours,
  },

  // ─── Services ─────────────────────────────────────────────────────────────
  // Price is in USD. priceFrom is minimum; priceTo is maximum (if range applies).
  // Update prices, descriptions, and duration to match your actual menu.
  services: [
    {
      id: "knotless-medium",
      name: "Knotless Braids — Medium",
      description:
        "Our most popular style. Lightweight, natural-looking knotless box braids with no tension at the root.",
      priceFrom: 180,
      priceTo: 220,
      duration: "4–6 hours",
      category: "Knotless Braids",
      featured: true,
    },
    {
      id: "knotless-small",
      name: "Knotless Braids — Small",
      description:
        "Fine, detailed knotless braids for a sleek and elegant look. More length retention and less scalp tension.",
      priceFrom: 220,
      priceTo: 280,
      duration: "6–8 hours",
      category: "Knotless Braids",
      featured: true,
    },
    {
      id: "knotless-large",
      name: "Knotless Braids — Large",
      description:
        "Bold and beautiful jumbo knotless braids. Fast install, statement look.",
      priceFrom: 150,
      priceTo: 180,
      duration: "3–4 hours",
      category: "Knotless Braids",
    },
    {
      id: "box-braids-medium",
      name: "Box Braids — Medium",
      description:
        "Classic box braids — a timeless protective style that lasts 6–8 weeks.",
      priceFrom: 160,
      priceTo: 200,
      duration: "4–6 hours",
      category: "Box Braids",
      featured: true,
    },
    {
      id: "box-braids-small",
      name: "Box Braids — Small",
      description:
        "Micro box braids for maximum length and style versatility.",
      priceFrom: 200,
      priceTo: 250,
      duration: "6–8 hours",
      category: "Box Braids",
    },
    {
      id: "box-braids-large",
      name: "Box Braids — Large",
      description:
        "Chunky box braids — quick install and bold style statement.",
      priceFrom: 130,
      priceTo: 160,
      duration: "3–4 hours",
      category: "Box Braids",
    },
    {
      id: "senegalese-twists",
      name: "Senegalese Twists",
      description:
        "Silky, smooth Senegalese twists that give a sophisticated, polished finish.",
      priceFrom: 160,
      priceTo: 210,
      duration: "4–6 hours",
      category: "Twists",
      featured: true,
    },
    {
      id: "passion-twists",
      name: "Passion Twists",
      description:
        "Bohemian passion twists with a textured, natural curl pattern at the ends.",
      priceFrom: 150,
      priceTo: 190,
      duration: "4–5 hours",
      category: "Twists",
    },
    {
      id: "spring-twists",
      name: "Spring Twists",
      description:
        "Lightweight, fluffy spring twists that look like natural locs in progress.",
      priceFrom: 140,
      priceTo: 180,
      duration: "3–5 hours",
      category: "Twists",
    },
    {
      id: "faux-locs",
      name: "Faux Locs",
      description:
        "Beautiful distressed or soft faux locs for a bohemian, earthy look.",
      priceFrom: 180,
      priceTo: 260,
      duration: "5–8 hours",
      category: "Locs",
    },
    {
      id: "cornrows-simple",
      name: "Cornrows — Straight Back",
      description:
        "Classic straight-back cornrows. Clean, neat, and long-lasting.",
      priceFrom: 60,
      priceTo: 100,
      duration: "1–2 hours",
      category: "Cornrows",
    },
    {
      id: "cornrows-design",
      name: "Cornrows with Design",
      description:
        "Custom cornrow patterns and designs — curves, zigzags, and more.",
      priceFrom: 100,
      priceTo: 160,
      duration: "2–3 hours",
      category: "Cornrows",
    },
    {
      id: "feed-in-braids",
      name: "Feed-In Braids",
      description:
        "Natural-looking cornrows using the feed-in technique — no bulk at roots.",
      priceFrom: 80,
      priceTo: 150,
      duration: "2–3 hours",
      category: "Cornrows",
    },
    {
      id: "goddess-braids",
      name: "Goddess Braids",
      description:
        "Thick, elegant goddess braids styled in intricate updos or flowing patterns.",
      priceFrom: 120,
      priceTo: 180,
      duration: "2–4 hours",
      category: "Natural Styles",
    },
  ] as Service[],

  // ─── Gallery ──────────────────────────────────────────────────────────────
  // Add your photos to: public/gallery/
  // Update src paths and alt text to match your actual images.
  // Images should be JPG/WEBP at minimum 800px wide for quality display.
  gallery: [
    {
      id: "g1",
      src: "/gallery/knotless-medium-1.jpg",
      alt: "Medium knotless box braids — waist length, black hair",
      style: "Knotless Braids",
      featured: true,
    },
    {
      id: "g2",
      src: "/gallery/box-braids-1.jpg",
      alt: "Small box braids with beads — shoulder length",
      style: "Box Braids",
      featured: true,
    },
    {
      id: "g3",
      src: "/gallery/senegalese-twists-1.jpg",
      alt: "Long Senegalese twists — dark brown",
      style: "Senegalese Twists",
      featured: true,
    },
    {
      id: "g4",
      src: "/gallery/passion-twists-1.jpg",
      alt: "Passion twists with burgundy color",
      style: "Passion Twists",
      featured: true,
    },
    {
      id: "g5",
      src: "/gallery/faux-locs-1.jpg",
      alt: "Distressed faux locs — natural brown",
      style: "Faux Locs",
      featured: true,
    },
    {
      id: "g6",
      src: "/gallery/cornrows-design-1.jpg",
      alt: "Cornrows with curved design and feed-in technique",
      style: "Cornrows with Design",
      featured: true,
    },
    {
      id: "g7",
      src: "/gallery/knotless-small-1.jpg",
      alt: "Small knotless braids with ombre color — hip length",
      style: "Knotless Braids",
    },
    {
      id: "g8",
      src: "/gallery/goddess-braids-1.jpg",
      alt: "Goddess braids updo with gold accessories",
      style: "Goddess Braids",
    },
    {
      id: "g9",
      src: "/gallery/spring-twists-1.jpg",
      alt: "Spring twists — shoulder length, natural black",
      style: "Spring Twists",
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

/** Returns services filtered by category */
export function getServicesByCategory(category: ServiceCategory): Service[] {
  return (business.services as readonly Service[]).filter(
    (s) => s.category === category
  );
}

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

/** Returns all unique service categories from the menu */
export function getServiceCategories(): ServiceCategory[] {
  const cats = (business.services as readonly Service[]).map((s) => s.category);
  return Array.from(new Set(cats));
}

/** Formats a day's hours for display */
export function formatHours(day: DayHours): string {
  if (day.closed) return "Closed";
  return `${day.open} – ${day.close}`;
}
