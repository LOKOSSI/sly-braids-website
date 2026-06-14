import type { Metadata } from "next";
import BookButton from "@/components/BookButton";
import { business, formatHours } from "@/data/business";

export const metadata: Metadata = {
  title: "Contact & Hours",
  description: `Contact ${business.name}. Find our address, phone number, business hours, and book your appointment online.`,
};

const days = [
  { key: "monday",    label: "Monday"    },
  { key: "tuesday",   label: "Tuesday"   },
  { key: "wednesday", label: "Wednesday" },
  { key: "thursday",  label: "Thursday"  },
  { key: "friday",    label: "Friday"    },
  { key: "saturday",  label: "Saturday"  },
  { key: "sunday",    label: "Sunday"    },
] as const;

// Detect today's day name (server-side)
function getTodayKey() {
  const d = new Date().getDay(); // 0 = Sunday
  const map = ["sunday","monday","tuesday","wednesday","thursday","friday","saturday"] as const;
  return map[d];
}

export default function ContactPage() {
  const todayKey = getTodayKey();

  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-36 pb-16 px-4 text-center">
        <p className="text-brand-gold/80 text-sm uppercase tracking-widest mb-3 font-semibold">Get in Touch</p>
        <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold mb-4">Contact Us</h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
        <p className="text-white/60 max-w-xl mx-auto">
          We&apos;d love to hear from you. Book online, call us, or stop by in person.
        </p>
      </section>

      {/* ── Contact Cards ─────────────────────────────────────── */}
      <section className="max-w-6xl mx-auto section-padding grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
        {/* Phone */}
        <div className="card p-8 text-center">
          <div className="w-14 h-14 bg-brand-gold-pale rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
          </div>
          <h2 className="font-playfair text-xl font-bold text-brand-purple mb-2">Call Us</h2>
          <a
            href={`tel:${business.phone}`}
            className="text-brand-gold font-semibold hover:text-brand-gold-dark transition-colors text-lg"
          >
            {business.phone}
          </a>
        </div>

        {/* Email */}
        <div className="card p-8 text-center">
          <div className="w-14 h-14 bg-brand-gold-pale rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
          </div>
          <h2 className="font-playfair text-xl font-bold text-brand-purple mb-2">Email</h2>
          <a
            href={`mailto:${business.email}`}
            className="text-brand-gold font-semibold hover:text-brand-gold-dark transition-colors break-all"
          >
            {business.email}
          </a>
        </div>

        {/* Address */}
        <div className="card p-8 text-center">
          <div className="w-14 h-14 bg-brand-gold-pale rounded-full flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-brand-purple" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <h2 className="font-playfair text-xl font-bold text-brand-purple mb-2">Location</h2>
          <address className="not-italic text-gray-600 text-sm">
            {business.address.street}<br />
            {business.address.city}, {business.address.state} {business.address.zip}
          </address>
          <a
            href={business.address.googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-3 text-brand-gold text-sm font-semibold hover:underline"
          >
            Get Directions ↗
          </a>
        </div>
      </section>

      {/* ── Hours & Booking ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pb-16 grid grid-cols-1 lg:grid-cols-2 gap-10">

        {/* Hours table */}
        <div className="card p-8">
          <h2 className="font-playfair text-2xl font-bold text-brand-purple mb-2">Business Hours</h2>
          <div className="w-12 h-1 bg-brand-gold rounded-full mb-6" />
          <ul className="space-y-3">
            {days.map(({ key, label }) => {
              const dayHours = business.hours[key];
              const isClosed = dayHours.closed;
              const isToday = key === todayKey;
              return (
                <li
                  key={key}
                  className={`flex justify-between items-center py-2 px-3 rounded-lg ${
                    isToday ? "bg-brand-gold-pale font-semibold" : ""
                  }`}
                >
                  <span className={`text-sm ${isToday ? "text-brand-purple-dark" : "text-gray-600"}`}>
                    {label}
                    {isToday && (
                      <span className="ml-2 text-xs bg-brand-gold text-brand-purple-dark px-2 py-0.5 rounded-full font-bold">
                        Today
                      </span>
                    )}
                  </span>
                  <span className={`text-sm ${isClosed ? "text-gray-400" : isToday ? "text-brand-purple" : "text-gray-800"}`}>
                    {formatHours(dayHours)}
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-5 text-xs text-gray-500 leading-relaxed border-t border-gray-100 pt-4">
            {business.hoursNote}
          </p>
        </div>

        {/* Booking card */}
        <div className="bg-brand-purple rounded-2xl p-8 flex flex-col justify-center text-center">
          <div className="text-5xl mb-4">📅</div>
          <h2 className="font-playfair text-2xl font-bold text-white mb-3">
            Book Your Appointment
          </h2>
          <p className="text-white/60 text-sm mb-6 leading-relaxed">
            Skip the phone tag. Book your appointment online anytime — in seconds.
            Choose your style, pick your date, and you&apos;re set.
          </p>
          <BookButton label="Book Now" size="lg" className="mx-auto" />

          {/* Google Business link */}
          <a
            href={business.googleBusinessLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 text-brand-gold/60 hover:text-brand-gold text-xs transition-colors"
          >
            View us on Google ↗
          </a>
        </div>
      </section>

      {/* ── Map placeholder ───────────────────────────────────── */}
      <section className="max-w-6xl mx-auto px-4 pb-16">
        <div className="rounded-2xl overflow-hidden bg-brand-purple-dark h-64 flex items-center justify-center">
          {/*
            To embed a real Google Map, replace this block with an <iframe>:

            <iframe
              src="https://www.google.com/maps/embed?pb=YOUR_EMBED_CODE"
              width="100%"
              height="256"
              style={{ border: 0 }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />

            Get the embed code from:
            Google Maps → Share → Embed a map → Copy HTML
          */}
          <div className="text-center text-white/40">
            <div className="text-4xl mb-3">🗺️</div>
            <p className="text-sm">Add Google Maps embed here</p>
            <p className="text-xs mt-1">
              Edit <code>src/app/contact/page.tsx</code> and replace this block with your map iframe
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
