import Link from "next/link";
import Image from "next/image";
import { BUSINESS_CATEGORIES } from "@/lib/constants";
import { ArrowRight, Check, ShieldCheck, Mail, Phone, MapPin } from "lucide-react";

export default function HomePage() {
  return (
    <div className="bg-white text-gray-950 font-sans selection:bg-black selection:text-white">
      {/* =========================================================================
          HERO SECTION — Leica-inspired confidence, generous whitespace, single cinematic image
         ========================================================================= */}
      <section className="border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-8">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-[#D9222A]" />
                <span className="text-xs font-mono font-bold tracking-[0.25em] text-gray-500 uppercase">
                  Established 2016 · India
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-gray-950 leading-[1.08]">
                Technology. <br />
                Equipment. <br />
                <span className="text-gray-500">Possibilities.</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl font-normal">
                Connecting people with professional imaging equipment, aerial systems and modern
                technology. Operating all over Maharashtra, Delhi, and Gujarat with verified physical
                diagnostics and direct commercial settlement.
              </p>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href="/buy"
                  className="px-7 py-4 bg-black text-white text-xs font-bold uppercase tracking-[0.16em] hover:bg-gray-800 transition-colors"
                >
                  Buy Equipment
                </Link>
                <Link
                  href="/sell"
                  className="px-7 py-4 border-2 border-black text-black text-xs font-bold uppercase tracking-[0.16em] hover:bg-black hover:text-white transition-colors"
                >
                  Sell Equipment
                </Link>
              </div>

              <div className="pt-8 border-t border-gray-200 grid grid-cols-3 gap-4 text-xs font-mono text-gray-500 uppercase tracking-wider">
                <div>
                  <span className="block text-gray-950 font-bold text-sm">2016</span>
                  <span className="text-[11px] text-gray-500">MH · DL · GJ</span>
                </div>
                <div>
                  <span className="block text-gray-950 font-bold text-sm">100%</span>
                  <span className="text-[11px] text-gray-500">Diagnostic Check</span>
                </div>
                <div>
                  <span className="block text-gray-950 font-bold text-sm">Direct</span>
                  <span className="text-[11px] text-gray-500">Settlement</span>
                </div>
              </div>
            </div>

            {/* Right Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] w-full border border-gray-200 bg-gray-50 overflow-hidden group">
                <Image
                  src="https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1600&q=85"
                  alt="Professional aerial and cinema technology equipment"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 left-3 bg-[#D9222A] text-white text-[10px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider">
                  New Vertical · Drones
                </div>
              </div>
              <p className="text-[11px] font-mono text-gray-500 mt-2 text-right">
                Certified enterprise aerial systems & cinema camera bodies.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          COMPANY STORY — Leica-style restraint: "Built on experience. Evolving with technology."
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAFAFA] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D9222A] uppercase">
                Company Heritage
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight leading-tight">
                Built on experience. <br />
                Evolving with technology.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-6 text-sm sm:text-base text-gray-700 leading-relaxed">
              <p>
                DARKZONE TECHNOLOGIES LTD. was established in 2016 as a specialized equipment trading
                desk. For over eight years, we have operated with a singular focus: connecting verified
                institutions, production houses, and cinematographers with genuine, fully audited
                technology equipment across India.
              </p>
              <p>
                Our trading operations originated with large-format cinema camera bodies and precision
                optical glass. As technology and visual storytelling evolved, we methodically expanded
                into high-output studio lighting systems, motorized stabilizers, and wireless video
                infrastructure.
              </p>
              <p>
                Responding to modern industrial and creative requirements, we introduced our dedicated
                <strong> Enterprise Drones & Aerial Systems</strong> vertical. We do not operate a
                public consumer e-commerce catalogue; all procurement and asset liquidations are
                conducted through bilateral communication, calibrated physical inspection, and direct
                bank settlement.
              </p>

              <div className="pt-2">
                <Link
                  href="/about"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-black hover:text-[#D9222A] transition-colors"
                >
                  <span>Explore Company Heritage</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          OUR BUSINESS — Authentic commercial photography across all 6 categories
         ========================================================================= */}
      <section className="py-20 sm:py-28 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div className="space-y-2">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D9222A] uppercase">
                Trading Verticals
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
                Six Specialized Categories
              </h2>
            </div>
            <p className="text-sm text-gray-500 max-w-md">
              Each trading desk is staffed by technical specialists who verify sensor health, optical
              coatings, and flight logs before any transaction closes.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {BUSINESS_CATEGORIES.map((cat, idx) => (
              <div
                key={cat.id}
                className="border border-gray-200 bg-white flex flex-col justify-between group hover:border-black transition-colors"
              >
                <div className="space-y-5 p-6">
                  {/* Category Image */}
                  <div className="relative aspect-[16/10] w-full border border-gray-100 bg-gray-100 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    {cat.isNew && (
                      <span className="absolute top-2.5 left-2.5 bg-[#D9222A] text-white text-[10px] font-mono font-bold px-2 py-0.5 uppercase tracking-wider">
                        New Vertical
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-[11px] font-mono text-gray-400 uppercase tracking-widest mb-1">
                      Vertical 0{idx + 1}
                    </div>
                    <h3 className="text-lg font-bold text-gray-950 group-hover:text-[#D9222A] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="text-xs text-gray-600 mt-2 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-4 border-t border-gray-100 flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                  <Link
                    href={`/buy?category=${cat.id}`}
                    className="text-black hover:text-[#D9222A] transition-colors"
                  >
                    Buy
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link
                    href={`/sell?category=${cat.id}`}
                    className="text-gray-600 hover:text-black transition-colors"
                  >
                    Sell
                  </Link>
                  <span className="text-gray-300">|</span>
                  <Link
                    href={`/our-business#${cat.id}`}
                    className="text-gray-400 hover:text-black transition-colors flex items-center gap-1 font-mono text-[11px]"
                  >
                    <span>Details</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BUY & SELL DUAL DESKS — Minimalist, balanced corporate presentation
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAFAFA] border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D9222A] uppercase">
              Trading Desks
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
              Procurement & Liquidation
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* BUY DESK */}
            <div className="border border-gray-200 bg-white p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                  Desk 01 · Buy
                </span>
                <span className="text-xs font-mono text-[#D9222A] font-bold uppercase">
                  Sourcing Network
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-950">
                &ldquo;Find the equipment you&apos;re looking for.&rdquo;
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                Looking for a specific cinema camera body, matched prime set, or enterprise inspection
                drone? Submit your brand, model, and condition requirement. We tap into verified
                private inventories and institutional studio networks across India.
              </p>

              <ul className="space-y-2.5 text-xs text-gray-600 pt-2">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <span>Exact model matching across cinema, aerial, and optical systems</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <span>Sensor mapping, shutter verification, and flight telemetry analysis</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-black shrink-0 mt-0.5" />
                  <span>Insured transit with nationwide handover protocols</span>
                </li>
              </ul>

              <div className="pt-4">
                <Link
                  href="/buy"
                  className="inline-block px-6 py-3.5 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                >
                  Submit Buy Enquiry
                </Link>
              </div>
            </div>

            {/* SELL DESK */}
            <div className="border border-gray-200 bg-white p-8 sm:p-10 space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-widest">
                  Desk 02 · Sell
                </span>
                <span className="text-xs font-mono text-[#D9222A] font-bold uppercase">
                  Direct Valuation
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-950">
                &ldquo;Turn your equipment into an opportunity.&rdquo;
              </h3>

              <p className="text-sm text-gray-600 leading-relaxed">
                Whether you have brand-new sealed surplus stock, lightly tested open-box units, or
                fully operational pre-owned production gear, DARKZONE provides a direct institutional
                exit with clear inspection benchmarks and structured bank settlement.
              </p>

              <div className="grid grid-cols-3 gap-2.5 pt-2">
                <div className="p-3 border border-gray-200 bg-gray-50 text-center">
                  <div className="text-xs font-bold text-gray-950">Sealed Pack</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">Brand New Unopened</div>
                </div>
                <div className="p-3 border border-gray-200 bg-gray-50 text-center">
                  <div className="text-xs font-bold text-gray-950">Open Box</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">Demo / Light Test</div>
                </div>
                <div className="p-3 border border-gray-200 bg-gray-50 text-center">
                  <div className="text-xs font-bold text-gray-950">Pre-Owned</div>
                  <div className="text-[10px] text-gray-500 font-mono mt-0.5">Certified Working</div>
                </div>
              </div>

              <div className="pt-4">
                <Link
                  href="/sell"
                  className="inline-block px-6 py-3.5 border-2 border-black text-black text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                >
                  Submit Equipment to Sell
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          HOW IT WORKS — Direct protocol
         ========================================================================= */}
      <section className="py-20 sm:py-28 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-16 space-y-2">
            <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D9222A] uppercase">
              Operational Standard
            </span>
            <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
              How Direct Trading Works
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="border border-gray-200 p-6 space-y-3 bg-white">
              <span className="text-xs font-mono font-bold text-[#D9222A]">STAGE 01</span>
              <h3 className="text-base font-bold text-gray-950">Submit Specification</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Provide exact hardware model, condition tier, documentation status, and high-resolution
                photographs.
              </p>
            </div>

            <div className="border border-gray-200 p-6 space-y-3 bg-white">
              <span className="text-xs font-mono font-bold text-[#D9222A]">STAGE 02</span>
              <h3 className="text-base font-bold text-gray-950">Technical Review</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Our specialists examine sensor pixel integrity, shutter actuations, flight telemetry,
                and serial records.
              </p>
            </div>

            <div className="border border-gray-200 p-6 space-y-3 bg-white">
              <span className="text-xs font-mono font-bold text-[#D9222A]">STAGE 03</span>
              <h3 className="text-base font-bold text-gray-950">Direct Discussion</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                We connect directly via telephone or WhatsApp to review commercial pricing, handover
                logistics, and timeline.
              </p>
            </div>

            <div className="border border-gray-200 p-6 space-y-3 bg-white">
              <span className="text-xs font-mono font-bold text-[#D9222A]">STAGE 04</span>
              <h3 className="text-base font-bold text-gray-950">Insured Settlement</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Benchmark verification is completed, followed by direct financial settlement and
                insured Pan India dispatch.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          CONTACT SECTION
         ========================================================================= */}
      <section className="py-20 sm:py-28 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="text-xs font-mono font-bold tracking-[0.2em] text-[#D9222A] uppercase">
                Corporate Desk
              </span>
              <h2 className="text-3xl sm:text-4xl font-black text-gray-950 tracking-tight">
                Connect with our trading specialists.
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed max-w-lg">
                For fleet procurement, studio liquidation, or commercial partnership inquiries, speak
                directly with our trading engineers.
              </p>

              <div className="pt-2 space-y-2 text-xs font-mono text-gray-700">
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#D9222A]" />
                  <a href="mailto:darkzone.techn@gmail.com" className="hover:underline text-gray-900 font-semibold">
                    darkzone.techn@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-2.5">
                  <MapPin className="w-4 h-4 text-[#D9222A]" />
                  <span>DARKZONE TECHNOLOGIES LTD. · Westgate Business Bay, S.G. Highway, Ahmedabad</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#D9222A]" />
                  <span>Operating all over Maharashtra, Delhi, and Gujarat</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col sm:flex-row gap-4">
              <Link
                href="/contact"
                className="text-center px-7 py-4 bg-black text-white text-xs font-bold uppercase tracking-wider hover:bg-gray-800 transition-colors"
              >
                Send Message
              </Link>
              <Link
                href="/our-business"
                className="text-center px-7 py-4 border-2 border-black text-black text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
              >
                View Categories
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
