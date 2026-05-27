"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BookButton from "@/components/BookButton";
import { business } from "@/data/business";

const navLinks = [
  { href: "/",        label: "Home"     },
  { href: "/services",label: "Services" },
  { href: "/gallery", label: "Gallery"  },
  { href: "/about",   label: "About"    },
  { href: "/contact", label: "Contact"  },
];

export default function Navbar() {
  const [isOpen,     setIsOpen]     = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  // Add shadow + background tint on scroll
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-brand-purple/95 backdrop-blur-md shadow-lg"
          : "bg-brand-purple"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between h-16 md:h-20">

        {/* ── Logo ──────────────────────────────────────────────────── */}
        <Link
          href="/"
          className="font-playfair text-2xl md:text-3xl font-bold text-white hover:text-brand-gold transition-colors duration-200"
          aria-label={`${business.name} — go to homepage`}
        >
          <span className="text-brand-gold">SLY</span>
          <span className="text-white ml-1">BRAIDS</span>
        </Link>

        {/* ── Desktop Nav ───────────────────────────────────────────── */}
        <ul className="hidden md:flex items-center gap-1">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className={`px-4 py-2 rounded-lg font-inter text-sm font-medium transition-colors duration-200 ${
                  pathname === href
                    ? "text-brand-gold"
                    : "text-white/80 hover:text-white hover:bg-white/10"
                }`}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTA ───────────────────────────────────────────── */}
        <div className="hidden md:block">
          <BookButton label="Book Appointment" size="sm" />
        </div>

        {/* ── Mobile Hamburger ──────────────────────────────────────── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-brand-gold"
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? (
            // X icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            // Hamburger icon
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </nav>

      {/* ── Mobile Drawer ─────────────────────────────────────────────── */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-screen opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="bg-brand-purple-dark border-t border-white/10 px-4 py-4 flex flex-col gap-2">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`px-4 py-3 rounded-lg font-inter font-medium transition-colors duration-200 ${
                pathname === href
                  ? "text-brand-gold bg-white/10"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {label}
            </Link>
          ))}
          <div className="mt-2 pt-2 border-t border-white/10">
            <BookButton label="Book Appointment" size="md" className="w-full justify-center" />
          </div>
        </div>
      </div>
    </header>
  );
}
