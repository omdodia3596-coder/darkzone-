"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ProductCategory,
  ConditionPreference,
  INDIAN_STATES,
  CATEGORY_BRANDS,
} from "@/lib/types";
import { submitBuyEnquiryAction } from "@/app/actions/enquiries";
import { CheckCircle2, AlertCircle } from "lucide-react";

const CATEGORY_MODELS: Record<ProductCategory, string[]> = {
  drones: [
    "DJI Inspire 3 Combo",
    "DJI Matrice 350 RTK",
    "DJI Mavic 3 Enterprise Thermal",
    "DJI Mavic 3 Pro Cine",
    "Autel EVO Max 4T",
    "Freefly Alta X",
  ],
  cameras: [
    "Sony FX6 Cinema Line",
    "Sony FX3 Full-Frame",
    "Sony FX9 6K",
    "ARRI Alexa Mini LF",
    "RED V-Raptor 8K VV",
    "RED Komodo-X 6K",
    "Canon Cinema EOS C70",
    "Canon C300 Mark III",
    "Blackmagic URSA Mini Pro 12K",
  ],
  lenses: [
    "Cooke SP3 Full Frame Prime Set",
    "ZEISS Supreme Prime Set",
    "Angénieux EZ-1 / EZ-2 Zooms",
    "Canon CN-E Primes",
    "Sigma Cine Prime Set",
    "Sony FE C 16-35mm T3.1 G",
  ],
  photography: [
    "Profoto Pro-11 2400 AirTTL",
    "Profoto B10X Plus Kit",
    "Aputure Electro Storm CS15",
    "Broncolor Siros 800 S WiFi",
    "Nanlite Forza 720B",
  ],
  gimbals: [
    "DJI Ronin 4D 6K / 8K",
    "DJI RS 3 Pro / RS 4 Pro",
    "Freefly MōVI Pro",
    "Tilta Float Handheld Support",
    "Steadicam M-2 Sled",
  ],
  video: [
    "Teradek Bolt 4K LT 750 / 1500 Kit",
    "SmallHD Cine 13 4K Monitor",
    "Atomos Shogun Ultra 7\" Monitor",
    "Blackmagic ATEM Studio 4K8",
    "Sound Devices 833 Field Recorder",
  ],
};

function BuyFormContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as ProductCategory | null;

  const [category, setCategory] = useState<ProductCategory>(
    categoryParam && ["drones", "cameras", "lenses", "photography", "gimbals", "video"].includes(categoryParam)
      ? categoryParam
      : "cameras"
  );
  const [brand, setBrand] = useState("Sony");
  const [customBrand, setCustomBrand] = useState("");
  const [model, setModel] = useState("");
  const [conditionPreference, setConditionPreference] = useState<ConditionPreference>("either");
  const [budgetRange, setBudgetRange] = useState("₹2,00,000 - ₹5,00,000");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [additionalRequirements, setAdditionalRequirements] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successResult, setSuccessResult] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  const handleCategoryChange = (newCat: ProductCategory) => {
    setCategory(newCat);
    const available = CATEGORY_BRANDS[newCat];
    if (available && available.length > 0) {
      setBrand(available[0]);
    }
    setCustomBrand("");
  };

  useEffect(() => {
    if (categoryParam && ["drones", "cameras", "lenses", "photography", "gimbals", "video"].includes(categoryParam)) {
      handleCategoryChange(categoryParam);
    }
  }, [categoryParam]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const finalBrand = brand === "Other" ? customBrand : brand;
    if (!finalBrand) {
      setErrorMsg("Please specify the brand.");
      return;
    }
    if (!model) {
      setErrorMsg("Please specify the model.");
      return;
    }
    if (!fullName || !mobile || !city || !state) {
      setErrorMsg("Please fill out all required contact and location fields.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await submitBuyEnquiryAction({
        category,
        brand: finalBrand,
        model,
        conditionPreference,
        budgetRange,
        city,
        state,
        fullName,
        mobile,
        email,
        additionalRequirements,
      });

      if (res.success && res.referenceNumber) {
        setSuccessResult({
          referenceNumber: res.referenceNumber,
          message: res.message || "Enquiry registered.",
        });
        window.scrollTo({ top: 80, behavior: "smooth" });
      } else {
        setErrorMsg(res.error || "Submission failed. Please check inputs.");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {successResult ? (
        <div className="border border-gray-200 bg-white p-8 sm:p-12 text-center space-y-4">
          <CheckCircle2 className="w-12 h-12 text-black mx-auto" />
          <h2 className="text-2xl font-bold text-gray-950">Requirement Registered</h2>
          <div className="p-3 bg-gray-50 border border-gray-200 font-mono text-sm max-w-sm mx-auto">
            <span className="text-gray-500">Reference Number: </span>
            <strong className="text-gray-950">{successResult.referenceNumber}</strong>
          </div>
          <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
            Our procurement team has received your requirement. A specialist will review current
            holdings and contact you directly at <span className="font-semibold text-gray-900">{mobile}</span>.
          </p>
          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => {
                setSuccessResult(null);
                setModel("");
                setAdditionalRequirements("");
              }}
              className="px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800"
            >
              Submit Another Requirement
            </button>
            <Link
              href="/"
              className="px-5 py-2.5 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider hover:bg-gray-50"
            >
              Return Home
            </Link>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-8">
          {errorMsg && (
            <div className="p-4 border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          {/* Step 1: Category */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-xs font-bold text-gray-400 uppercase">Step 1</span>
              <h3 className="text-lg font-bold text-gray-950">Select Equipment Category</h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {[
                { id: "drones", name: "Drones & Aerial Systems" },
                { id: "cameras", name: "Cameras & Imaging" },
                { id: "lenses", name: "Lenses & Cine Optics" },
                { id: "photography", name: "Photography Equipment" },
                { id: "gimbals", name: "Gimbals & Stabilizers" },
                { id: "video", name: "Video Production" },
              ].map((c) => (
                <button
                  type="button"
                  key={c.id}
                  onClick={() => handleCategoryChange(c.id as ProductCategory)}
                  className={`p-3 text-left border text-xs font-medium transition-all ${
                    category === c.id
                      ? "border-black bg-black text-white font-semibold shadow-sm ring-1 ring-black"
                      : "border-gray-200 text-gray-700 bg-white hover:border-gray-400 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{c.name}</span>
                    {category === c.id && <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 ml-1" />}
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Specifications */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Step 2</span>
                <h3 className="text-lg font-bold text-gray-950">Equipment Specifications</h3>
              </div>
              <span className="text-xs text-gray-500 font-medium capitalize">Category: {category}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-800">Brand / Manufacturer *</label>
                  <span className="text-[11px] text-gray-500">{(CATEGORY_BRANDS[category] || []).length} options</span>
                </div>
                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    if (e.target.value !== "Other") setCustomBrand("");
                  }}
                  className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 font-medium focus:border-black focus:outline-none"
                >
                  {CATEGORY_BRANDS[category].map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>

                {/* Quick Brand selection chips */}
                <div className="flex flex-wrap gap-1 pt-1">
                  {CATEGORY_BRANDS[category].map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => {
                        setBrand(b);
                        if (b !== "Other") setCustomBrand("");
                      }}
                      className={`px-2 py-0.5 text-[11px] border font-medium transition-colors ${
                        brand === b
                          ? "border-black bg-black text-white"
                          : "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>

                {brand === "Other" && (
                  <input
                    type="text"
                    required
                    placeholder="Specify manufacturer name"
                    value={customBrand}
                    onChange={(e) => setCustomBrand(e.target.value)}
                    className="mt-2 w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                  />
                )}
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-800">Exact Model Requirement *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sony FX6 Body, DJI Inspire 3 Combo..."
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            {/* Quick Model Suggestions */}
            <div>
              <span className="text-[11px] text-gray-500 font-medium block mb-1.5">
                Popular in this category:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORY_MODELS[category]?.map((m) => (
                  <button
                    type="button"
                    key={m}
                    onClick={() => setModel(m)}
                    className="text-xs px-2.5 py-1 bg-gray-100 text-gray-700 hover:bg-gray-200 transition-colors"
                  >
                    + {m}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Condition Preference *</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: "new", label: "Brand New" },
                    { id: "pre-owned", label: "Pre-Owned" },
                    { id: "either", label: "Either" },
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.id}
                      onClick={() => setConditionPreference(p.id as ConditionPreference)}
                      className={`py-2 text-xs border text-center transition-colors ${
                        conditionPreference === p.id
                          ? "border-black bg-black text-white font-medium"
                          : "border-gray-200 text-gray-700 hover:border-gray-400"
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Target Budget Bracket *</label>
                <select
                  value={budgetRange}
                  onChange={(e) => setBudgetRange(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                >
                  <option value="Under ₹1,50,000">Under ₹1,50,000</option>
                  <option value="₹1,50,000 - ₹3,50,000">₹1,50,000 - ₹3,50,000</option>
                  <option value="₹3,50,000 - ₹7,00,000">₹3,50,000 - ₹7,00,000</option>
                  <option value="₹7,00,000 - ₹15,00,000">₹7,00,000 - ₹15,00,000</option>
                  <option value="₹15,00,000+">₹15,00,000+ (Enterprise / Fleet)</option>
                </select>
              </div>
            </div>

            <div className="space-y-1 pt-2">
              <label className="text-xs font-medium text-gray-700">
                Additional Requirements or Notes
              </label>
              <textarea
                rows={3}
                placeholder="Specify preferred shutter hours, required lens mount, needed accessories, or timeline..."
                value={additionalRequirements}
                onChange={(e) => setAdditionalRequirements(e.target.value)}
                className="w-full border border-gray-300 p-2.5 text-sm text-gray-900 focus:border-black focus:outline-none resize-none"
              />
            </div>
          </div>

          {/* Step 3: Contact & Delivery Location */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-xs font-bold text-gray-400 uppercase">Step 3</span>
              <h3 className="text-lg font-bold text-gray-950">Contact & Delivery Location</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Vikram Sharma"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Mobile Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Email Address (Optional)</label>
                <input
                  type="email"
                  placeholder="vikram@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">City *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mumbai, Bengaluru"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">State *</label>
                <select
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                >
                  {INDIAN_STATES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs text-gray-500">
                Direct quotation via phone/WhatsApp within 24 hours.
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 disabled:opacity-50 transition-colors"
              >
                {submitting ? "Submitting..." : "Submit Buy Requirement"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function BuyPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <section className="border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Procurement
          </span>
          <h1 className="text-3xl font-extrabold text-gray-950 tracking-tight">
            Buy Equipment
          </h1>
          <p className="text-sm text-gray-600 max-w-xl">
            Submit your specific equipment requirement. Our trade desk matches requests with verified
            inventories across India.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="p-12 text-center text-sm text-gray-500">Loading form...</div>}>
        <BuyFormContent />
      </Suspense>
    </div>
  );
}
