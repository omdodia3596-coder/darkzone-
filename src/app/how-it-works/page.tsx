import type { Metadata } from "next";
import Link from "next/link";
import { AlertCircle } from "lucide-react";

export const metadata: Metadata = {
  title: "How It Works",
  description:
    "Structured trading protocols for buying and selling technology equipment at DARKZONE TECHNOLOGIES LTD.",
};

const BUY_STEPS = [
  {
    step: "1",
    title: "Submit Requirement",
    desc: "Complete the online procurement form with your target category, brand, model, condition preference, and budget.",
  },
  {
    step: "2",
    title: "Team Reviews Enquiry",
    desc: "Our equipment desk evaluates active holdings and checks verified studio networks across India.",
  },
  {
    step: "3",
    title: "Availability & Pricing Discussion",
    desc: "We share exact unit specs, condition reports (shutter count, sensor clarity, or flight hours), and commercial pricing.",
  },
  {
    step: "4",
    title: "Direct Communication",
    desc: "Our team reviews all technical details, included accessories, and delivery schedules directly via phone or WhatsApp.",
  },
  {
    step: "5",
    title: "Transaction & Delivery",
    desc: "Equipment is packaged in protective cases and dispatched via insured courier with physical inspection verification.",
  },
];

const SELL_STEPS = [
  {
    step: "1",
    title: "Submit Equipment Details",
    desc: "Choose between Sealed Pack, Open Box, or Pre-Owned. Provide model names, purchase date, condition notes, and photos.",
  },
  {
    step: "2",
    title: "Product Review",
    desc: "Our specialists examine submitted photographs, invoice validity, warranty records, and market demand.",
  },
  {
    step: "3",
    title: "Verification & Valuation",
    desc: "We determine an institutional valuation based on real-time market data, condition tier, and diagnostic benchmarks.",
  },
  {
    step: "4",
    title: "Offer & Negotiation",
    desc: "We present a direct purchase offer or valuation range and agree on handover and inspection terms.",
  },
  {
    step: "5",
    title: "Transaction & Settlement",
    desc: "Equipment undergoes physical benchmarking at our verification facility, followed by prompt bank settlement.",
  },
];

export default function HowItWorksPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Header */}
      <section className="border-b border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Process Overview
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
            How Direct Trading Works
          </h1>
          <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
            Every transaction is conducted through a structured five-stage protocol. We prioritize
            technical inspection, transparency, and direct communication.
          </p>
        </div>
      </section>

      {/* Notice Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        <div className="p-4 border border-amber-200 bg-amber-50 text-amber-900 text-xs sm:text-sm flex items-start gap-3">
          <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-700" />
          <div className="leading-relaxed">
            <strong>Trading Policy:</strong> DARKZONE TECHNOLOGIES LTD. does not guarantee automatic
            acceptance of submissions, pre-determined valuations, or upfront uninspected payouts.
            All transactions are subject to physical benchmarking and mutual agreement.
          </div>
        </div>
      </section>

      {/* Buying Process */}
      <section className="py-12 lg:py-16 border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Procurement
              </span>
              <h2 className="text-2xl font-bold text-gray-950">How Buying Works</h2>
            </div>
            <Link
              href="/buy"
              className="self-start sm:self-auto px-4 py-2 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800"
            >
              Submit Buy Enquiry
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {BUY_STEPS.map((step) => (
              <div key={step.step} className="border border-gray-200 bg-white p-5 space-y-3">
                <span className="text-xs font-bold text-gray-400">STAGE {step.step}</span>
                <h3 className="text-sm font-bold text-gray-950">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Selling Process */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-500">
                Liquidation
              </span>
              <h2 className="text-2xl font-bold text-gray-950">How Selling Works</h2>
            </div>
            <Link
              href="/sell"
              className="self-start sm:self-auto px-4 py-2 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider hover:bg-gray-50"
            >
              Submit Equipment
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {SELL_STEPS.map((step) => (
              <div key={step.step} className="border border-gray-200 bg-white p-5 space-y-3">
                <span className="text-xs font-bold text-gray-400">STAGE {step.step}</span>
                <h3 className="text-sm font-bold text-gray-950">{step.title}</h3>
                <p className="text-xs text-gray-600 leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
