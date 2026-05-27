import BookButton from "@/components/BookButton";
import { type GalleryImage } from "@/data/business";

interface GalleryGridProps {
  images: GalleryImage[];
  showBookButton?: boolean;
}

export default function GalleryGrid({ images, showBookButton = true }: GalleryGridProps) {
  return (
    <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
      {images.map((image) => (
        <GalleryItem key={image.id} image={image} showBookButton={showBookButton} />
      ))}
    </div>
  );
}

function GalleryItem({
  image,
  showBookButton,
}: {
  image: GalleryImage;
  showBookButton: boolean;
}) {
  return (
    <article className="break-inside-avoid relative group overflow-hidden rounded-2xl bg-brand-purple-dark shadow-md">
      {/*
        Replace this placeholder div with a real <Image> component
        once you have photos in public/gallery/.

        Example:
        import Image from "next/image";
        <Image
          src={image.src}
          alt={image.alt}
          width={600}
          height={800}
          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
        />
      */}
      <div
        className="w-full aspect-[3/4] bg-gradient-to-br from-brand-purple to-brand-purple-light flex items-center justify-center"
        aria-label={image.alt}
        role="img"
      >
        {/* Placeholder — remove once real images are added */}
        <div className="text-center px-4">
          <div className="text-4xl mb-2">✂️</div>
          <p className="text-white/60 text-sm font-inter">{image.style}</p>
          <p className="text-white/30 text-xs mt-1">Add photo to</p>
          <code className="text-white/30 text-xs">public{image.src}</code>
        </div>
      </div>

      {/* Hover overlay */}
      <div className="absolute inset-0 bg-brand-purple-dark/0 group-hover:bg-brand-purple-dark/60 transition-all duration-300 flex flex-col items-center justify-end p-4 gap-3 opacity-0 group-hover:opacity-100">
        <p className="text-white font-playfair text-lg font-semibold text-center">
          {image.style}
        </p>
        {showBookButton && (
          <BookButton label="Book This Style" size="sm" />
        )}
      </div>

      {/* Style label (always visible at bottom) */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3 group-hover:opacity-0 transition-opacity duration-300">
        <p className="text-white text-sm font-semibold">{image.style}</p>
      </div>
    </article>
  );
}
