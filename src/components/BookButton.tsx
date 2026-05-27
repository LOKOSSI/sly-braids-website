/**
 * BookButton — Reusable booking CTA button.
 *
 * ALL "Book Now", "Book Appointment", and "Book This Style" buttons
 * in the site must use this component. It pulls the booking URL from
 * src/data/business.ts so there is a single place to update it.
 */
import { business } from "@/data/business";

type Variant = "primary" | "secondary" | "ghost";
type Size    = "sm" | "md" | "lg";

interface BookButtonProps {
  label?: string;
  variant?: Variant;
  size?: Size;
  className?: string;
}

const sizeClasses: Record<Size, string> = {
  sm: "px-4 py-2 text-sm",
  md: "px-6 py-3 text-base",
  lg: "px-8 py-4 text-lg",
};

const variantClasses: Record<Variant, string> = {
  primary: "btn-primary",
  secondary: "btn-secondary",
  ghost: "btn-ghost",
};

export default function BookButton({
  label    = "Book Now",
  variant  = "primary",
  size     = "md",
  className = "",
}: BookButtonProps) {
  return (
    <a
      href={business.bookingLink}
      target="_blank"
      rel="noopener noreferrer"
      className={`${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
      aria-label={`${label} — opens Trendit booking page`}
    >
      <span>✂</span>
      <span>{label}</span>
    </a>
  );
}
