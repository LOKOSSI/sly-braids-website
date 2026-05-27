import Link from "next/link";
import BookButton from "@/components/BookButton";
import ServiceCard from "@/components/ServiceCard";
import TestimonialCard from "@/components/TestimonialCard";
import GalleryGrid from "@/components/GalleryGrid";
import {
  business,
  getFeaturedServices,
  getFeaturedGallery,
} from "@/data/business";

export default function HomePage() {
  const featuredServices = getFeaturedServices();
  const featuredGallery = getFeaturedGallery().slice(0, 6);

  return (
    <>
      {/* ════════════════════════════════════════════════════════
          HERO
      ════════════════════════════════════════════════════════ */}
      <section className="min-h-screen bg-hero-gradient flex items-center justify-center relative overflow-hidden pt-20">
        {/* Decorative circles */}
        <div className="absolute top-1/4 -left-16 w-64 h-64 rounded-full bg-brand-gold/5 blur-3xl" aria-hidden="true" />
        <div className="absolute bottom-1/4 -right-16 w-96 h-96 rounded-full bg-brand-gold/5 blur-3xl" aria-hidden="true" />

        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto py-16">
          {/* Eyebrow */}
          <p className="text-brand-gold/80 font-inter text-sm md:text-base uppercase tracking-widest mb-4 font-medium">
            Professional Hair Braiding
          </p>

          {/* Headline */}
          <h1 className="font-playfair text-5xl sm:text-6xl md:text-8xl font-bold text-white leading-tight mb-4">
            <span className="text-brand-gold">SLY</span> BRAIDS
          </h1>

          {/* Tagline */}
          <p className="font-playfair text-xl md:text-2xl text-white/70 italic mb-10">
            {business.tagline}
          </p>

          {/* CTA row */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <BookButton label="Book Appointment" size="lg" />
            <Link href="/services" className="btn-ghost">
              View Services
            </Link>
          </div>

          {/* Trust badges */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-14 text-white/50 text-sm">
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">⭐⭐⭐⭐⭐</span>
              5-Star Rated
            </span>
            <span className="w-px h-4 bg-white/20 hidden sm:block" />
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">✂</span>
              Expert Braider
            </span>
            <span className="w-px h-4 bg-white/20 hidden sm:block" />
            <span className="flex items-center gap-2">
              <span className="text-brand-gold">🌿</span>
              Natural Hair Care
            </span>
          </div>
        </div>

        {/* Scroll chevron */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/30 animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          FEATURED SERVICES
      ════════════════════════════════════════════════════════ */}
      <section className="section-padding max-w-7xl mx-auto">
        <p className="text-center text-brand-gold text-sm uppercase tracking-widest font-semibold mb-3">
          Our Menu
        </p>
        <h2 className="section-heading mb-4">Popular Services</h2>
        <div className="gold-divider" />
        <p className="text-center text-gray-500 mt-4 mb-12 max-w-xl mx-auto">
          Protective styles crafted with care. Every braid placed with precision and intention.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        <div className="text-center mt-10">
          <Link href="/services" className="btn-secondary">
            View Full Menu
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          WHY CHOOSE US
      ════════════════════════════════════════════════════════ */}
      <section className="bg-brand-purple text-white section-padding">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-brand-gold/70 text-sm uppercase tracking-widest font-semibold mb-3">
            Why SLY BRAIDS
          </p>
          <h2 className="font-playfair text-3xl md:text-4xl text-center text-white mb-4">
            More Than a Hairstyle
          </h2>
          <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
          <p className="text-center text-white/60 mb-12 max-w-xl mx-auto">
            We combine artistry, care, and expertise to give you a style that lasts and hair that thrives.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.about.values.map((value) => (
              <div
                key={value.label}
                className="bg-white/5 rounded-2xl p-6 text-center hover:bg-white/10 transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{value.icon}</div>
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

      {/* ════════════════════════════════════════════════════════
          GALLERY PREVIEW
      ════════════════════════════════════════════════════════ */}
      <section className="section-padding max-w-7xl mx-auto">
        <p className="text-center text-brand-gold text-sm uppercase tracking-widest font-semibold mb-3">
          Portfolio
        </p>
        <h2 className="section-heading mb-4">Our Work</h2>
        <div className="gold-divider" />
        <p className="text-center text-gray-500 mt-4 mb-12 max-w-xl mx-auto">
          Every style tells a story. Browse our gallery and find your next look.
        </p>

        <GalleryGrid images={featuredGallery} showBookButton={true} />

        <div className="text-center mt-10">
          <Link href="/gallery" className="btn-secondary">
            View Full Gallery
          </Link>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          TESTIMONIALS
      ════════════════════════════════════════════════════════ */}
      <section className="bg-brand-gold-pale section-padding">
        <div className="max-w-6xl mx-auto">
          <p className="text-center text-brand-purple/60 text-sm uppercase tracking-widest font-semibold mb-3">
            Happy Clients
          </p>
          <h2 className="section-heading mb-4">What They Say</h2>
          <div className="gold-divider" />
          <p className="text-center text-gray-500 mt-4 mb-12 max-w-xl mx-auto">
            Don&apos;t take our word for it — here&apos;s what our clients have to say.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {business.testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>

          <div className="text-center mt-10">
            <a
              href={business.googleBusinessLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-secondary"
            >
              See All Reviews on Google
            </a>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          BOOKING CTA BANNER
      ════════════════════════════════════════════════════════ */}
      <section className="bg-hero-gradient section-padding text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="font-playfair text-3xl md:text-5xl text-white mb-4">
            Ready to Transform Your Look?
          </h2>
          <p className="text-white/70 mb-8 text-lg">
            Book your appointment online in seconds. No waiting, no phone calls.
          </p>
          <BookButton label="Book Your Appointment Now" size="lg" />
        </div>
      </section>
    </>
  );
}
