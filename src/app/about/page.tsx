import type { Metadata } from "next";
import Link from "next/link";
import BookButton from "@/components/BookButton";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "About Us",
  description: `Learn about ${business.name} — professional African hair braiding with ${business.about.yearsExperience}+ years of experience.`,
};

export default function AboutPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-36 pb-16 px-4 text-center">
        <p className="text-brand-gold/80 text-sm uppercase tracking-widest mb-3 font-semibold">Our Story</p>
        <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold mb-4">About SLY BRAIDS</h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
        <p className="text-white/60 max-w-xl mx-auto text-lg italic font-playfair">
          &ldquo;{business.about.mission}&rdquo;
        </p>
      </section>

      {/* ── Story Section ─────────────────────────────────────── */}
      <section className="max-w-4xl mx-auto section-padding px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Photo placeholder */}
          <div className="aspect-[3/4] bg-gradient-to-br from-brand-purple to-brand-purple-light rounded-2xl flex items-center justify-center">
            {/*
              Replace with your photo:
              import Image from "next/image";
              <Image src="/about/stylist.jpg" alt="Stylist at SLY BRAIDS" fill className="object-cover rounded-2xl" />
            */}
            <div className="text-center">
              <div className="text-6xl mb-4">✂️</div>
              <p className="text-white/50 text-sm">Add your photo to</p>
              <code className="text-white/40 text-xs">public/about/stylist.jpg</code>
            </div>
          </div>

          {/* Text */}
          <div>
            <p className="text-brand-gold text-sm uppercase tracking-widest font-semibold mb-3">
              Meet the Artist
            </p>
            <h2 className="font-playfair text-3xl md:text-4xl text-brand-purple font-bold mb-4">
              Hi, I&apos;m {business.about.stylistName}
            </h2>
            <div className="w-12 h-1 bg-brand-gold rounded-full mb-6" />
            <p className="text-gray-600 leading-relaxed mb-4">
              {business.about.story}
            </p>
            <p className="text-gray-600 leading-relaxed">
              With {business.about.yearsExperience}+ years of experience, I&apos;ve had the privilege
              of transforming hundreds of clients — giving them styles that protect their natural
              hair and make them feel absolutely radiant.
            </p>

            {/* Specialties */}
            <div className="mt-6">
              <p className="text-sm font-semibold text-brand-purple mb-3">My Specialties:</p>
              <div className="flex flex-wrap gap-2">
                {business.about.specialties.map((spec) => (
                  <span
                    key={spec}
                    className="bg-brand-gold-pale text-brand-purple-dark text-xs font-semibold px-3 py-1.5 rounded-full"
                  >
                    {spec}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-8">
              <BookButton label="Book With Me" size="md" />
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ────────────────────────────────────────────── */}
      <section className="bg-brand-purple section-padding">
        <div className="max-w-5xl mx-auto">
          <p className="text-center text-brand-gold/70 text-sm uppercase tracking-widest font-semibold mb-3">
            What Drives Us
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-white mb-4">
            Our Values
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full mb-12" />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.about.values.map((value) => (
              <div
                key={value.label}
                className="text-center bg-white/5 rounded-2xl p-8 hover:bg-white/10 transition-colors duration-300"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="font-playfair text-xl font-semibold text-brand-gold mb-2">
                  {value.label}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats ─────────────────────────────────────────────── */}
      <section className="bg-brand-gold-pale section-padding">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: `${business.about.yearsExperience}+`, label: "Years of Experience" },
            { value: "500+",  label: "Happy Clients"       },
            { value: "5 ⭐",  label: "Google Rating"       },
            { value: "100%",  label: "Natural Hair Safe"   },
          ].map(({ value, label }) => (
            <div key={label}>
              <div className="font-playfair text-4xl md:text-5xl font-bold text-brand-purple mb-2">
                {value}
              </div>
              <p className="text-gray-500 text-sm">{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient section-padding text-center">
        <h2 className="font-playfair text-3xl md:text-4xl text-white mb-4">
          Let&apos;s Create Something Beautiful
        </h2>
        <p className="text-white/70 mb-8">Book your appointment today and experience the SLY BRAIDS difference.</p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <BookButton label="Book Now" size="lg" />
          <Link href="/services" className="btn-ghost">
            Explore Services
          </Link>
        </div>
      </section>
    </>
  );
}
