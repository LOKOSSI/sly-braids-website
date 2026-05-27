/**
 * /book — Redirects immediately to the Trendit booking page.
 * This keeps the booking URL in one place (business.ts).
 * Useful for QR codes, business cards, or any link pointing to /book.
 */
import { redirect } from "next/navigation";
import { business } from "@/data/business";

export default function BookPage() {
  redirect(business.bookingLink);
}
