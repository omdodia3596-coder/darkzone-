"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandLogo from "./BrandLogo";

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-gray-50 border-t border-gray-200 text-gray-600 text-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Company */}
          <div className="space-y-4 md:col-span-1">
            <BrandLogo />
            <p className="text-xs text-gray-500 leading-relaxed">
              DARKZONE TECHNOLOGIES LTD.
              <br />
              Established 2016. Operating across Maharashtra, Delhi & Gujarat.
              <br />
              Professional technology equipment trading, procurement and valuation.
              <br />
              <a
                href="mailto:darkzone.techn@gmail.com"
                className="text-gray-900 font-semibold hover:underline mt-1.5 inline-block"
              >
                darkzone.techn@gmail.com
              </a>
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/" className="hover:text-black">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-black">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/our-business" className="hover:text-black">
                  Our Business
                </Link>
              </li>
              <li>
                <Link href="/how-it-works" className="hover:text-black">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-black">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Business Verticals */}
          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Equipment Categories
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/our-business#drones" className="hover:text-black">
                  Drones & Aerial Systems
                </Link>
              </li>
              <li>
                <Link href="/our-business#cameras" className="hover:text-black">
                  Cameras & Imaging
                </Link>
              </li>
              <li>
                <Link href="/our-business#lenses" className="hover:text-black">
                  Lenses & Cine Optics
                </Link>
              </li>
              <li>
                <Link href="/our-business#photography" className="hover:text-black">
                  Photography Equipment
                </Link>
              </li>
              <li>
                <Link href="/our-business#gimbals" className="hover:text-black">
                  Gimbals & Stabilizers
                </Link>
              </li>
              <li>
                <Link href="/our-business#video" className="hover:text-black">
                  Video Production Equipment
                </Link>
              </li>
            </ul>
          </div>

          {/* Trading Desks */}
          <div>
            <h4 className="text-xs font-semibold text-gray-900 uppercase tracking-wider mb-4">
              Direct Trading Desks
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <Link href="/buy" className="hover:text-black font-medium">
                  Submit Buy Requirement →
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-black font-medium">
                  Submit Equipment to Sell →
                </Link>
              </li>
              <li className="pt-2 text-gray-500 font-medium">
                Operating all over Maharashtra, Delhi, and Gujarat.
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <div>
            © 2016 DARKZONE TECHNOLOGIES LTD. All rights reserved.
          </div>
          <div className="flex items-center space-x-6">
            <span>Corporate Trading Only · No Public E-Commerce</span>
            <span>·</span>
            <Link href="/admin" className="text-gray-500 hover:text-black font-semibold">
              Admin Panel
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
