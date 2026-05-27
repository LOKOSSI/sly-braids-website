import type { Metadata } from "next";
import BookButton from "@/components/BookButton";
import ServiceCard from "@/components/ServiceCard";
import { business, getServicesByCategory, getServiceCategories, formatPrice } from "@/data/business";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: `Full braiding services menu at ${business.name}. Box braids, knotless braids, twists, cornrows, faux locs, and more. View prices and book online.`,
};

export default function ServicesPage() {
  const categories = getServiceCategories();

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-36 pb-16 px-4 text-center">
        <p className="text-brand-gold/80 text-sm uppercase tracking-widest mb-3 font-semibold">Menu & Pricing</p>
        <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold mb-4">Our Services</h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
        <p className="text-white/60 max-w-xl mx-auto">
          All styles use premium braiding hair. Prices vary by size, length, and complexity.
          Book online or message us to discuss custom quotes.
        </p>
        <div className="mt-8">
          <BookButton label="Book Now" size="lg" />
        </div>
      </section>

      {/* ── Pricing note ──────────────────────────────────────── */}
      <div className="bg-brand-gold-pale py-4 px-4 text-center text-sm text-brand-purple-dark">
        <strong>Note:</strong> Prices shown are starting rates. Final price depends on hair length, density, and style complexity.
        Hair (braiding hair) is{" "}
        <span className="font-semibold">included in the price</span>.
      </div>

      {/* ── Services by Category ──────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-16 space-y-16">
        {categories.map((category) => {
          const services = getServicesByCategory(category);
          return (
            <section key={category} id={category.toLowerCase().replace(/\s+/g, "-")}>
              {/* Category heading */}
              <div className="flex items-center gap-4 mb-8">
                <h2 className="font-playfair text-2xl md:text-3xl font-bold text-brand-purple whitespace-nowrap">
                  {category}
                </h2>
                <div className="flex-1 h-px bg-brand-gold/30" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {services.map((service) => (
                  <ServiceCard key={service.id} service={service} />
                ))}
              </div>
            </section>
          );
        })}
      </div>

      {/* ── Quick Price Table ─────────────────────────────────── */}
      <section className="bg-brand-purple-dark text-white px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-playfair text-3xl text-center text-white mb-2">Quick Price Reference</h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
          <p className="text-center text-white/50 text-sm mb-10">All prices include braiding hair.</p>

          <div className="bg-white/5 rounded-2xl overflow-hidden">
            {business.services.map((service, idx) => (
              <div
                key={service.id}
                className={`flex items-center justify-between px-6 py-4 ${
                  idx % 2 === 0 ? "bg-white/5" : ""
                }`}
              >
                <div>
                  <p className="text-white font-medium">{service.name}</p>
                  <p className="text-white/40 text-xs mt-0.5">{service.duration}</p>
                </div>
                <span className="text-brand-gold font-bold text-lg">
                  {formatPrice(service)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FAQ ───────────────────────────────────────────────── */}
      <section className="max-w-3xl mx-auto px-4 py-16">
        <h2 className="font-playfair text-3xl text-brand-purple text-center mb-2">
          Frequently Asked Questions
        </h2>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full mb-10" />

        <div className="space-y-6">
          {[
            {
              q: "Is braiding hair included in the price?",
              a: "Yes! All prices include the braiding hair needed for your style. You don't need to bring anything.",
            },
            {
              q: "How long do braids last?",
              a: "Most styles last 6–10 weeks with proper care. We recommend moisturizing your scalp and wrapping at night.",
            },
            {
              q: "Do I need a deposit to book?",
              a: "A deposit may be required for longer appointments. This will be noted during the booking process.",
            },
            {
              q: "Can I choose my own colors?",
              a: "Absolutely! Let us know your preferred color when booking or bring your own hair for specialty colors.",
            },
            {
              q: "How early should I arrive?",
              a: "Please arrive on time. If you're more than 15 minutes late, your appointment may need to be rescheduled.",
            },
          ].map(({ q, a }) => (
            <details key={q} className="group border border-brand-gold/20 rounded-xl overflow-hidden">
              <summary className="flex items-center justify-between px-6 py-4 cursor-pointer font-semibold text-brand-purple hover:bg-brand-gold-pale/50 transition-colors">
                {q}
                <svg
                  className="w-5 h-5 text-brand-gold transition-transform duration-200 group-open:rotate-180 flex-shrink-0 ml-4"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </summary>
              <div className="px-6 pb-5 text-gray-600 text-sm leading-relaxed border-t border-brand-gold/10 pt-4">
                {a}
              </div>
            </details>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-brand-gold-pale py-16 px-4 text-center">
        <h2 className="font-playfair text-3xl text-brand-purple mb-4">
          Found Your Style?
        </h2>
        <p className="text-gray-600 mb-8">Book your appointment now — it only takes a minute.</p>
        <BookButton label="Book My Appointment" size="lg" />
      </section>
    </>
  );
}
