import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { CheckCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "DARKZONE TECHNOLOGIES LTD. has been operating across India since 2016, specializing in technology equipment trading, procurement and valuation.",
};

export default function AboutPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Header */}
      <section className="border-b border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex items-center space-x-2">
            <span className="w-2 h-2 rounded-full bg-[#D9222A]" />
            <span className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
              Corporate Overview · Est. 2016
            </span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-neutral-950 tracking-tight">
            Built on experience.<br className="hidden sm:inline" /> Evolving with technology.
          </h1>
          <p className="text-base text-neutral-600 max-w-2xl leading-relaxed">
            Established in 2016. High-end technology equipment trading, procurement and valuation
            across India with certified technical inspection and direct settlement.
          </p>
        </div>
      </section>

      {/* History and Evolution */}
      <section className="py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-gray-700 leading-relaxed">
              <h2 className="text-2xl font-bold text-gray-950">Company Evolution Since 2016</h2>
              <p>
                DARKZONE TECHNOLOGIES LTD. began operations in 2016 as a specialized trading entity
                for independent film crews, broadcast studios, and production houses in India.
              </p>
              <p>
                Our core model centers on technical integrity: rather than operating a mass consumer
                marketplace, we connect verified buyers and institutional sellers directly. Over
                the years, our business broadened to encompass precision optical glass, high-output
                studio lighting systems, motorized camera stabilization, and wireless video workflows.
              </p>
              <p>
                Most recently, we introduced our <strong>Drone & Aerial Systems</strong> trading
                vertical to serve growing commercial filming, survey, and industrial inspection
                needs across the country.
              </p>

              <div className="pt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 border border-gray-200 bg-gray-50">
                  <div className="font-bold text-gray-950">2016 Foundation</div>
                  <div className="text-xs text-gray-500 mt-1">Established trading desk in India</div>
                </div>
                <div className="p-4 border border-gray-200 bg-gray-50">
                  <div className="font-bold text-gray-950">MH · DL · GJ Desks</div>
                  <div className="text-xs text-gray-500 mt-1">Operating all over Maharashtra, Delhi & Gujarat</div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full border border-gray-200 bg-gray-100 overflow-hidden">
                <Image
                  src="https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80"
                  alt="Camera inspection and optics"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Operating Approach */}
      <section className="py-16 bg-gray-50 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-bold text-gray-950">Our Approach to Equipment Trading</h2>
            <p className="text-sm text-gray-600 mt-2">
              Every unit is handled with technical scrutiny to ensure fair valuations and reliable
              hardware for production use.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border border-gray-200 bg-white p-6 space-y-3">
              <CheckCircle className="w-5 h-5 text-gray-800" />
              <h3 className="font-bold text-gray-950">Physical & Diagnostic Verification</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We inspect shutter counts, sensor pixel health, lens elements, optical coatings, and
                drone telemetry before concluding transactions.
              </p>
            </div>

            <div className="border border-gray-200 bg-white p-6 space-y-3">
              <CheckCircle className="w-5 h-5 text-gray-800" />
              <h3 className="font-bold text-gray-950">Direct & Discreet Communication</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We work directly with studio owners and production managers. No public catalogues,
                no bidding portals, and no exposed customer lists.
              </p>
            </div>

            <div className="border border-gray-200 bg-white p-6 space-y-3">
              <CheckCircle className="w-5 h-5 text-gray-800" />
              <h3 className="font-bold text-gray-950">Structured Payouts & Delivery</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Prompt bank settlement upon benchmark inspection and insured transit across every
                major Indian state.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-xl font-bold text-gray-950">Have equipment to buy or sell?</h3>
            <p className="text-xs text-gray-600 mt-1">
              Submit your requirements directly to our corporate desk.
            </p>
          </div>
          <div className="flex gap-3">
            <Link
              href="/buy"
              className="px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800"
            >
              Buy Equipment
            </Link>
            <Link
              href="/sell"
              className="px-5 py-2.5 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider hover:bg-gray-50"
            >
              Sell Equipment
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
