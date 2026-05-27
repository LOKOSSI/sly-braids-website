import type { Metadata } from "next";
import BookButton from "@/components/BookButton";
import GalleryGrid from "@/components/GalleryGrid";
import { business } from "@/data/business";

export const metadata: Metadata = {
  title: "Gallery",
  description: `Browse the ${business.name} portfolio — box braids, knotless braids, twists, cornrows, faux locs, and more.`,
};

export default function GalleryPage() {
  return (
    <>
      {/* ── Hero ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient pt-36 pb-16 px-4 text-center">
        <p className="text-brand-gold/80 text-sm uppercase tracking-widest mb-3 font-semibold">Portfolio</p>
        <h1 className="font-playfair text-4xl md:text-6xl text-white font-bold mb-4">Our Gallery</h1>
        <div className="w-16 h-1 bg-brand-gold mx-auto my-4 rounded-full" />
        <p className="text-white/60 max-w-xl mx-auto">
          Every style in our portfolio was crafted in-house. Browse for inspiration and
          book the style you love.
        </p>
      </section>

      {/* ── Photo Instructions Banner (remove when photos are added) ── */}
      <div className="bg-amber-50 border-b border-amber-200 py-3 px-4 text-center text-sm text-amber-800">
        <strong>📸 Owner:</strong> Add your photos to{" "}
        <code className="bg-amber-100 px-1 rounded">public/gallery/</code>{" "}
        and update the image paths in{" "}
        <code className="bg-amber-100 px-1 rounded">src/data/business.ts</code>. Remove this banner when done.
      </div>

      {/* ── Gallery Grid ──────────────────────────────────────── */}
      <section className="max-w-7xl mx-auto section-padding">
        <GalleryGrid images={business.gallery} showBookButton={true} />
      </section>

      {/* ── CTA ───────────────────────────────────────────────── */}
      <section className="bg-hero-gradient section-padding text-center">
        <h2 className="font-playfair text-3xl md:text-4xl text-white mb-4">
          See a Style You Love?
        </h2>
        <p className="text-white/70 mb-8">
          Book now and we&apos;ll recreate your favourite look — or create something new just for you.
        </p>
        <BookButton label="Book This Style" size="lg" />
      </section>
    </>
  );
}
