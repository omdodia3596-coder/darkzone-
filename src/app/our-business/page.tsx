import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { BUSINESS_CATEGORIES } from "@/lib/constants";
import { Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Our Business Verticals",
  description:
    "Six specialized technology trading categories: Drones & aerial systems, cameras, lenses, photography equipment, gimbals, and video production hardware.",
};

export default function OurBusinessPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Page Header */}
      <section className="border-b border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Business Verticals
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
            Six Specialized Trading Categories
          </h1>
          <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
            DARKZONE operates dedicated trading desks for professional equipment. We do not host a
            public catalogue; instead, we match specific customer requirements directly against
            verified institutional and private inventory.
          </p>
        </div>
      </section>

      {/* Categories Detailed List */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {BUSINESS_CATEGORIES.map((cat, index) => (
            <div
              key={cat.id}
              id={cat.id}
              className="scroll-mt-24 border border-gray-200 bg-white p-6 sm:p-10"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                {/* Image */}
                <div className="lg:col-span-5">
                  <div className="relative aspect-[4/3] w-full border border-gray-200 bg-gray-100 overflow-hidden">
                    <Image
                      src={cat.image}
                      alt={cat.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                    {cat.isNew && (
                      <span className="absolute top-3 left-3 bg-black text-white text-[10px] font-bold px-2 py-0.5 uppercase tracking-wider">
                        New Vertical
                      </span>
                    )}
                  </div>
                </div>

                {/* Info */}
                <div className="lg:col-span-7 space-y-5">
                  <div className="space-y-1">
                    <div className="text-xs font-mono text-gray-400 uppercase tracking-wider">
                      Category 0{index + 1} · {cat.subtitle}
                    </div>
                    <h2 className="text-2xl font-bold text-gray-950">{cat.title}</h2>
                  </div>

                  <p className="text-sm text-gray-600 leading-relaxed">{cat.description}</p>

                  <div className="pt-2">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-900 mb-2">
                      Enquiry Scope:
                    </h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-600">
                      {cat.enquiryScope.map((scope, idx) => (
                        <li key={idx} className="flex items-start gap-1.5">
                          <Check className="w-3.5 h-3.5 text-black shrink-0 mt-0.5" />
                          <span>{scope}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-2 flex flex-wrap gap-1.5 text-xs">
                    <span className="text-gray-400 font-mono text-[11px] mr-1">Brands:</span>
                    {cat.brands.map((b) => (
                      <span key={b} className="px-2 py-0.5 bg-gray-100 text-gray-700 text-[11px]">
                        {b}
                      </span>
                    ))}
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex gap-3">
                    <Link
                      href={`/buy?category=${cat.id}`}
                      className="px-4 py-2 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800"
                    >
                      Buy {cat.title.split("&")[0]}
                    </Link>
                    <Link
                      href={`/sell?category=${cat.id}`}
                      className="px-4 py-2 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider hover:bg-gray-50"
                    >
                      Sell {cat.title.split("&")[0]}
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
