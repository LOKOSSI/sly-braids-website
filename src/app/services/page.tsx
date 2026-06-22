import type { Metadata } from "next";
import BookButton from "@/components/BookButton";
import { business, getBookingUrl, type PricingCategory } from "@/data/business";

export const metadata: Metadata = {
  title: "Services & Pricing",
  description: `Full braiding services menu at ${business.name}. Knotless braids, box braids, twists, locs, cornrows, and more. View prices and book online.`,
};

export default function ServicesPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-36 pb-16 px-4 text-center">
        <p className="text-brand-gold/80 text-sm uppercase tracking-widest mb-3 font-semibold">Menu & Pricing</p>
        <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold mb-4">Services & Pricing</h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
        <p className="text-white/60 max-w-xl mx-auto">
          At {business.name}, we specialize in premium African hair braiding styles
          designed to protect your natural hair while helping you look and feel your best.
        </p>
        <div className="mt-8">
          <BookButton label="Book Now" size="lg" />
        </div>
      </section>

      {/* ── Pricing Menu ──────────────────────────────────────── */}
      <div className="max-w-4xl mx-auto px-4 md:px-8 py-16 space-y-14">
        {(business.pricingMenu as readonly PricingCategory[]).map((category) => (
          <PricingCategoryBlock key={category.id} category={category} />
        ))}

        {/* ── Important Information ──────────────────────────── */}
        <div id="important-info">
          <div className="flex items-center gap-4 mb-6">
            <h3 className="font-playfair text-2xl font-bold text-brand-purple whitespace-nowrap">
              Important Information
            </h3>
            <div className="flex-1 h-px bg-brand-gold/30" />
          </div>
          <ul className="bg-brand-gold-pale rounded-2xl p-6 space-y-3">
            {business.importantInfo.map((info) => (
              <li key={info} className="flex items-start gap-3 text-sm text-brand-purple-dark">
                <svg className="w-4 h-4 mt-0.5 text-brand-gold flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>{info}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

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
              a: "Hair is included for Knotless Braids and most Box Braid styles. Boho Knotless styles require curly human hair, which the client provides.",
            },
            {
              q: "How long do braids last?",
              a: "Most styles last 6–10 weeks with proper care. We recommend moisturizing your scalp and wrapping at night.",
            },
            {
              q: "Do I need a deposit to book?",
              a: "Yes, a deposit is required to secure your appointment. This will be noted during the booking process.",
            },
            {
              q: "Can I choose my own colors?",
              a: "Absolutely! Let us know your preferred color when booking — color mixing may require an additional charge.",
            },
            {
              q: "How early should I arrive?",
              a: "Please arrive on time. If you're more than 15 minutes late, your appointment may need to be rescheduled.",
            },
            {
              q: "Can I book an early morning appointment?",
              a: "Yes, early appointments before 10:00 AM are available upon request for an additional $100.",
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
          Ready For Your Next Look?
        </h2>
        <p className="text-gray-600 mb-8">Book your appointment today — it only takes a minute.</p>
        <BookButton label="Book Now" size="lg" />
      </section>
    </>
  );
}

function PricingCategoryBlock({ category }: { category: PricingCategory }) {
  return (
    <div id={category.id}>
      <div className="flex items-center gap-4 mb-2">
        <h2 className="font-playfair text-2xl md:text-3xl font-bold text-brand-purple whitespace-nowrap">
          {category.title}
        </h2>
        <div className="flex-1 h-px bg-brand-gold/30" />
      </div>
      {category.note && (
        <p className="text-xs uppercase tracking-wide text-brand-gold font-semibold mb-5">
          {category.note}
        </p>
      )}

      {category.type === "size-table" && (
        <div className="overflow-x-auto rounded-2xl border border-brand-gold/20">
          <div className="min-w-[420px]">
            <div className="flex bg-brand-purple text-white text-sm font-semibold">
              <div className="flex-1 px-4 py-3">Length</div>
              {category.sizes.map((size) => (
                <div key={size} className="w-20 sm:w-24 px-2 py-3 text-center whitespace-nowrap">
                  {size}
                </div>
              ))}
              <div className="w-8" aria-hidden="true" />
            </div>
            <div className="divide-y divide-brand-gold/10">
              {category.rows.map((row, idx) => (
                <div
                  key={row.length}
                  className={`flex items-center ${idx % 2 === 1 ? "bg-brand-gold-pale/40" : "bg-white"}`}
                >
                  <div className="flex-1 px-4 py-3 font-medium text-ink whitespace-nowrap">{row.length}</div>
                  {row.prices.map((price, i) => (
                    <a
                      key={i}
                      href={getBookingUrl(row.tids[i])}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-20 sm:w-24 px-2 py-3 text-center text-brand-purple font-semibold hover:bg-brand-gold-pale hover:underline transition-colors"
                    >
                      ${price}
                    </a>
                  ))}
                  <div className="w-8" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {category.type === "simple-table" && (
        <div className="rounded-2xl border border-brand-gold/20 overflow-hidden">
          <div className="flex bg-brand-purple text-white text-sm font-semibold">
            <div className="flex-1 px-4 py-3">Length</div>
            <div className="px-4 py-3">Price</div>
            <div className="w-8" aria-hidden="true" />
          </div>
          <div className="divide-y divide-brand-gold/10">
            {category.rows.map((row, idx) => (
              <PriceRowLink key={row.length} tid={row.tid} alt={idx % 2 === 1}>
                <div className="flex-1 px-4 py-3 font-medium text-ink">{row.length}</div>
                <div className="px-4 py-3 text-right text-brand-purple font-semibold whitespace-nowrap">
                  ${row.price}
                </div>
              </PriceRowLink>
            ))}
          </div>
        </div>
      )}

      {category.type === "list" && (
        <div className="rounded-2xl border border-brand-gold/20 overflow-hidden divide-y divide-brand-gold/10">
          {category.items.map((item, idx) => (
            <PriceRowLink key={item.label} tid={item.tid} alt={idx % 2 === 1}>
              <div className="flex-1 px-5 py-3 text-ink text-sm">{item.label}</div>
              <div className="px-5 py-3 text-brand-purple font-semibold text-sm whitespace-nowrap">
                {item.price}
              </div>
            </PriceRowLink>
          ))}
        </div>
      )}
    </div>
  );
}

function PriceRowLink({ children, tid, alt }: { children: React.ReactNode; tid: number; alt: boolean }) {
  return (
    <a
      href={getBookingUrl(tid)}
      target="_blank"
      rel="noopener noreferrer"
      className={`flex items-center group transition-colors hover:bg-brand-gold-pale ${
        alt ? "bg-brand-gold-pale/40" : "bg-white"
      }`}
    >
      {children}
      <svg
        className="w-4 h-4 mx-3 text-brand-gold/0 group-hover:text-brand-gold transition-colors flex-shrink-0"
        fill="none" stroke="currentColor" viewBox="0 0 24 24"
      >
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
    </a>
  );
}
