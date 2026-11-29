"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "About", href: "/about" },
  { label: "Business", href: "/our-business" },
  { label: "Buy Equipment", href: "/buy" },
  { label: "Sell Equipment", href: "/sell" },
  { label: "Contact", href: "/contact" },
  { label: "Admin Panel", href: "/admin" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Original DARKZONE Emblem Logo */}
        <BrandLogo />

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-9">
          {NAV_LINKS.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-xs font-semibold tracking-wider uppercase transition-colors relative py-1 ${
                  isActive
                    ? "text-black font-bold after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:bg-[#D9222A]"
                    : "text-gray-600 hover:text-black"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Action Buttons */}
        <div className="hidden sm:flex items-center space-x-3">
          <Link
            href="/buy"
            className="text-xs font-bold uppercase tracking-wider px-4 py-2.5 border border-gray-300 text-gray-900 hover:border-black transition-colors"
          >
            Buy Equipment
          </Link>
          <Link
            href="/sell"
            className="text-xs font-bold uppercase tracking-wider px-4 py-2.5 bg-black text-white hover:bg-[#D9222A] transition-colors"
          >
            Sell Equipment
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-gray-700 hover:text-black focus:outline-none"
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-6 py-6 space-y-4 shadow-xl">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`block py-2 text-sm font-semibold uppercase tracking-wider ${
                pathname === link.href ? "text-[#D9222A]" : "text-gray-800 hover:text-black"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <div className="pt-4 border-t border-gray-200 flex flex-col gap-2.5">
            <Link
              href="/buy"
              className="text-center py-3 border border-gray-300 text-xs font-bold uppercase tracking-wider text-gray-900"
            >
              Buy Equipment
            </Link>
            <Link
              href="/sell"
              className="text-center py-3 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-[#D9222A]"
            >
              Sell Equipment
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
