import type { Metadata } from "next";
import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { business } from "@/data/business";

// ─── Fonts ────────────────────────────────────────────────────────────────────

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

// ─── Metadata ─────────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: {
    default: `${business.name} — Professional Hair Braiding`,
    template: `%s | ${business.name}`,
  },
  description: business.description,
  keywords: [
    "hair braiding",
    "African braids",
    "box braids",
    "knotless braids",
    "protective styles",
    "hair salon",
    "Conyers GA braids",
    "Conyers hair braiding",
    "braids near me Conyers",
    business.address.city,
    business.address.state,
    "SLY BRAIDS",
  ],
  openGraph: {
    type: "website",
    siteName: business.name,
    title: `${business.name} — Professional Hair Braiding`,
    description: business.description,
  },
  robots: {
    index: true,
    follow: true,
  },
  themeColor: "#2D1B4E",
};

// ─── Root Layout ──────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable}`}>
      <body className="font-inter bg-cream text-ink">
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
