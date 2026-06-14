import Image from "next/image";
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
    <article className="break-inside-avoid relative group overflow-hidden rounded-2xl shadow-md">
      <Image
        src={image.src}
        alt={image.alt}
        width={600}
        height={800}
        className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Hover overlay */}
      {showBookButton && (
        <div className="absolute inset-0 bg-brand-purple-dark/0 group-hover:bg-brand-purple-dark/60 transition-all duration-300 flex flex-col items-center justify-end p-4 opacity-0 group-hover:opacity-100">
          <BookButton label="Book This Style" size="sm" />
        </div>
      )}
    </article>
  );
}
