"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ProductCategory,
  SellConditionTier,
  INDIAN_STATES,
  CATEGORY_BRANDS,
} from "@/lib/types";
import { submitSellSubmissionAction } from "@/app/actions/enquiries";
import {
  CheckCircle2,
  AlertCircle,
  UploadCloud,
  X,
  Video,
} from "lucide-react";

interface UploadedMedia {
  file: File;
  previewUrl: string;
  name: string;
  size: string;
  type: "image" | "video";
}

const CATEGORY_MODEL_PLACEHOLDERS: Record<ProductCategory, string> = {
  drones: "e.g. DJI Inspire 3 Combo, Matrice 350 RTK, Mavic 3 Pro",
  cameras: "e.g. Sony FX6, FX3 Cinema Line, ARRI Alexa Mini LF",
  lenses: "e.g. Cooke SP3 Prime Set, ZEISS Supreme Prime, Angénieux EZ-1",
  photography: "e.g. Profoto Pro-11 2400 AirTTL, Aputure Electro Storm CS15",
  gimbals: "e.g. DJI Ronin 4D 8K, DJI RS 4 Pro, Freefly MōVI Pro",
  video: "e.g. Teradek Bolt 4K 1500, SmallHD Cine 13, Atomos Shogun Ultra",
};

function SellFormContent() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category") as ProductCategory | null;

  // Selected selling tier (Option 1, 2, or 3)
  const [tier, setTier] = useState<SellConditionTier>("open-box");

  // Basic Information
  const initialCategory: ProductCategory =
    categoryParam && ["drones", "cameras", "lenses", "photography", "gimbals", "video"].includes(categoryParam)
      ? categoryParam
      : "cameras";

  const [category, setCategory] = useState<ProductCategory>(initialCategory);
  const [brand, setBrand] = useState(CATEGORY_BRANDS[initialCategory]?.[0] || "Sony");
  const [customBrand, setCustomBrand] = useState("");
  const [model, setModel] = useState("");
  const [purchaseDate, setPurchaseDate] = useState("");
  const [expectedPrice, setExpectedPrice] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("Maharashtra");
  const [fullName, setFullName] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");

  // Option 1: Sealed Pack
  const [sealIntact, setSealIntact] = useState(true);
  const [boxEverOpened, setBoxEverOpened] = useState(false);
  const [invoiceStatus, setInvoiceStatus] = useState("Original GST Invoice Available");
  const [warrantyStatus, setWarrantyStatus] = useState("Full Official Manufacturer Warranty");
  const [packagingCondition, setPackagingCondition] = useState("Factory Sealed / Pristine");

  // Option 2: Open Box
  const [openBoxOrigin, setOpenBoxOrigin] = useState("Showroom Display Unit (Zero Field Use)");

  // Option 3: Pre-Owned
  const [usageDescription, setUsageDescription] = useState("");
  const [physicalCondition, setPhysicalCondition] = useState("Flawless / Mint Condition");
  const [functionalCondition, setFunctionalCondition] = useState("100% Operational & Calibrated");
  const [repairHistory, setRepairHistory] = useState("Never Repaired / Original Components");
  const [accessoriesIncluded, setAccessoriesIncluded] = useState("All Original Box Accessories");

  // Drone specific fields
  const [droneFlightHours, setDroneFlightHours] = useState("");
  const [droneBatteryCount, setDroneBatteryCount] = useState("2 Batteries");
  const [droneBatteryHealth, setDroneBatteryHealth] = useState("Healthy (under 20 cycles)");
  const [droneControllerModel, setDroneControllerModel] = useState("DJI RC 2 / Standard");
  const [droneCrashHistory, setDroneCrashHistory] = useState("Zero Crashes or Hard Landings");
  const [droneFirmwareCareInfo, setDroneFirmwareCareInfo] = useState("");

  // Upload Management
  const [mediaList, setMediaList] = useState<UploadedMedia[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Status
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [successResult, setSuccessResult] = useState<{
    referenceNumber: string;
    message: string;
  } | null>(null);

  const handleCategoryChange = (newCat: ProductCategory) => {
    setCategory(newCat);
    const brands = CATEGORY_BRANDS[newCat] || [];
    if (brands.length > 0) {
      setBrand(brands[0]);
    }
    setCustomBrand("");
  };

  useEffect(() => {
    if (categoryParam && ["drones", "cameras", "lenses", "photography", "gimbals", "video"].includes(categoryParam)) {
      handleCategoryChange(categoryParam);
    }
  }, [categoryParam]);

  const handleFiles = (files: FileList | null) => {
    if (!files) return;
    const newMedia: UploadedMedia[] = [];

    Array.from(files).forEach((file) => {
      if (file.size > 25 * 1024 * 1024) {
        alert(`File ${file.name} exceeds 25MB limit.`);
        return;
      }

      const isVideo = file.type.startsWith("video/");
      const isImage = file.type.startsWith("image/");

      if (!isImage && !isVideo) {
        alert(`File ${file.name} is not supported.`);
        return;
      }

      const previewUrl = URL.createObjectURL(file);
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1) + " MB";

      newMedia.push({
        file,
        previewUrl,
        name: file.name,
        size: sizeMb,
        type: isVideo ? "video" : "image",
      });
    });

    setMediaList((prev) => [...prev, ...newMedia]);
  };

  const removeMedia = (index: number) => {
    setMediaList((prev) => {
      const copy = [...prev];
      URL.revokeObjectURL(copy[index].previewUrl);
      copy.splice(index, 1);
      return copy;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    const finalBrand = brand === "Other" ? customBrand : brand;
    if (!finalBrand) {
      setErrorMsg("Please specify the brand.");
      return;
    }
    if (!model) {
      setErrorMsg("Please specify the exact model.");
      return;
    }
    if (!expectedPrice) {
      setErrorMsg("Please enter your expected price.");
      return;
    }
    if (!fullName || !mobile || !city || !state) {
      setErrorMsg("Please complete all contact and location fields.");
      return;
    }

    setSubmitting(true);

    try {
      const mediaUrls = mediaList.map((m, idx) => `private-uploads/${Date.now()}-${idx}-${m.name}`);

      const res = await submitSellSubmissionAction({
        conditionTier: tier,
        category,
        brand: finalBrand,
        model,
        purchaseDate,
        expectedPrice,
        city,
        state,
        fullName,
        mobile,
        email,

        sealIntact: tier === "sealed-pack" ? sealIntact : undefined,
        boxEverOpened: tier === "sealed-pack" ? boxEverOpened : undefined,
        invoiceStatus,
        warrantyStatus,
        packagingCondition,
        usageDescription: tier !== "sealed-pack" ? usageDescription : undefined,
        physicalCondition: tier !== "sealed-pack" ? physicalCondition : undefined,
        functionalCondition: tier !== "sealed-pack" ? functionalCondition : undefined,
        repairHistory: tier !== "sealed-pack" ? repairHistory : undefined,
        accessoriesIncluded,

        droneFlightHours: category === "drones" ? droneFlightHours : undefined,
        droneBatteryCount: category === "drones" ? droneBatteryCount : undefined,
        droneBatteryHealth: category === "drones" ? droneBatteryHealth : undefined,
        droneControllerModel: category === "drones" ? droneControllerModel : undefined,
        droneCrashHistory: category === "drones" ? droneCrashHistory : undefined,
        droneFirmwareCareInfo: category === "drones" ? droneFirmwareCareInfo : undefined,

        mediaUrls,
      });

      if (res.success && res.referenceNumber) {
        setSuccessResult({
          referenceNumber: res.referenceNumber,
          message: res.message || "Equipment submission recorded.",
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
          <h2 className="text-2xl font-bold text-gray-950">Equipment Submitted for Valuation</h2>
          <div className="p-3 bg-gray-50 border border-gray-200 font-mono text-sm max-w-sm mx-auto">
            <span className="text-gray-500">Valuation Docket: </span>
            <strong className="text-gray-950">{successResult.referenceNumber}</strong>
          </div>
          <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
            Our valuation team will review your photos, condition notes, and pricing. A
            representative will contact you at <span className="font-semibold text-gray-900">{mobile}</span> with
            our purchase offer.
          </p>
          <div className="pt-4 flex justify-center gap-3">
            <button
              onClick={() => {
                setSuccessResult(null);
                setModel("");
                setMediaList([]);
              }}
              className="px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800"
            >
              Submit Another Item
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

          {/* Three Separate Selling Options */}
          <div className="space-y-3">
            <div className="flex items-center justify-between flex-wrap gap-2">
              <h2 className="text-sm font-semibold uppercase tracking-wider text-gray-700">
                Select Selling Option *
              </h2>
              <span className="text-xs font-semibold text-gray-900 bg-gray-100 px-3 py-1 border border-gray-300">
                Current Mode: <span className="uppercase text-black underline underline-offset-2">{tier.replace("-", " ")}</span>
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <button
                type="button"
                onClick={() => setTier("sealed-pack")}
                className={`p-4 text-left border-2 transition-all relative flex flex-col justify-between ${
                  tier === "sealed-pack"
                    ? "border-black bg-black text-white shadow-lg ring-2 ring-black/20"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-400 hover:bg-gray-50/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                      tier === "sealed-pack" ? "bg-white text-black" : "bg-gray-100 text-gray-600"
                    }`}>
                      Option 1
                    </span>
                    {tier === "sealed-pack" ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        Selected
                      </span>
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                    )}
                  </div>
                  <div className={`text-base font-bold ${tier === "sealed-pack" ? "text-white" : "text-gray-950"}`}>
                    Sealed Pack / Brand New
                  </div>
                  <div className={`text-xs mt-1 leading-relaxed ${tier === "sealed-pack" ? "text-gray-300" : "text-gray-500"}`}>
                    Factory unopened box with original manufacturer seals 100% intact.
                  </div>
                </div>
                <div className={`mt-3 pt-2 border-t text-[11px] font-medium ${
                  tier === "sealed-pack" ? "border-gray-800 text-gray-300" : "border-gray-100 text-gray-400"
                }`}>
                  Highest valuation tier
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTier("open-box")}
                className={`p-4 text-left border-2 transition-all relative flex flex-col justify-between ${
                  tier === "open-box"
                    ? "border-black bg-black text-white shadow-lg ring-2 ring-black/20"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-400 hover:bg-gray-50/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                      tier === "open-box" ? "bg-white text-black" : "bg-gray-100 text-gray-600"
                    }`}>
                      Option 2
                    </span>
                    {tier === "open-box" ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        Selected
                      </span>
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                    )}
                  </div>
                  <div className={`text-base font-bold ${tier === "open-box" ? "text-white" : "text-gray-950"}`}>
                    Open Box / Demo Unit
                  </div>
                  <div className={`text-xs mt-1 leading-relaxed ${tier === "open-box" ? "text-gray-300" : "text-gray-500"}`}>
                    Box unsealed for showroom display or testing, 0 hours field use, mint condition.
                  </div>
                </div>
                <div className={`mt-3 pt-2 border-t text-[11px] font-medium ${
                  tier === "open-box" ? "border-gray-800 text-gray-300" : "border-gray-100 text-gray-400"
                }`}>
                  Pristine demo equipment
                </div>
              </button>

              <button
                type="button"
                onClick={() => setTier("pre-owned")}
                className={`p-4 text-left border-2 transition-all relative flex flex-col justify-between ${
                  tier === "pre-owned"
                    ? "border-black bg-black text-white shadow-lg ring-2 ring-black/20"
                    : "border-gray-200 bg-white text-gray-800 hover:border-gray-400 hover:bg-gray-50/50"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 ${
                      tier === "pre-owned" ? "bg-white text-black" : "bg-gray-100 text-gray-600"
                    }`}>
                      Option 3
                    </span>
                    {tier === "pre-owned" ? (
                      <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-bold">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                        Selected
                      </span>
                    ) : (
                      <span className="w-3.5 h-3.5 rounded-full border border-gray-300" />
                    )}
                  </div>
                  <div className={`text-base font-bold ${tier === "pre-owned" ? "text-white" : "text-gray-950"}`}>
                    Pre-Owned Equipment
                  </div>
                  <div className={`text-xs mt-1 leading-relaxed ${tier === "pre-owned" ? "text-gray-300" : "text-gray-500"}`}>
                    Used production camera, cine lenses, gimbals, lighting, or drone systems.
                  </div>
                </div>
                <div className={`mt-3 pt-2 border-t text-[11px] font-medium ${
                  tier === "pre-owned" ? "border-gray-800 text-gray-300" : "border-gray-100 text-gray-400"
                }`}>
                  Instant payout based on condition
                </div>
              </button>
            </div>
          </div>

          {/* Equipment Details */}
          <div className="border border-gray-200 bg-white p-6 space-y-5">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Section 1</span>
                <h3 className="text-lg font-bold text-gray-950">Hardware Details</h3>
              </div>
              <span className="text-xs text-gray-500 font-medium">Step 1 of 4</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-800">Category *</label>
                <select
                  value={category}
                  onChange={(e) => handleCategoryChange(e.target.value as ProductCategory)}
                  className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 font-medium focus:border-black focus:outline-none"
                >
                  <option value="drones">Drones & Aerial Systems</option>
                  <option value="cameras">Cameras & Imaging</option>
                  <option value="lenses">Lenses & Cine Optics</option>
                  <option value="photography">Photography Equipment</option>
                  <option value="gimbals">Gimbals & Stabilizers</option>
                  <option value="video">Video Production</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-gray-800">Brand *</label>
                  <span className="text-[11px] text-gray-500">{(CATEGORY_BRANDS[category] || []).length} brands</span>
                </div>
                <select
                  value={brand}
                  onChange={(e) => {
                    setBrand(e.target.value);
                    if (e.target.value !== "Other") setCustomBrand("");
                  }}
                  className="w-full border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 font-medium focus:border-black focus:outline-none"
                >
                  {(CATEGORY_BRANDS[category] || []).map((b) => (
                    <option key={b} value={b}>
                      {b}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-gray-800">Exact Model *</label>
                <input
                  type="text"
                  required
                  placeholder={CATEGORY_MODEL_PLACEHOLDERS[category] || "e.g. Model name"}
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
            </div>

            {/* Quick Brand selection chips for rapid click */}
            <div className="space-y-1 pt-1">
              <span className="text-[11px] font-medium text-gray-500">
                Quick-Select Brand for {category.toUpperCase()}:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {(CATEGORY_BRANDS[category] || []).map((b) => (
                  <button
                    key={b}
                    type="button"
                    onClick={() => {
                      setBrand(b);
                      if (b !== "Other") setCustomBrand("");
                    }}
                    className={`px-2.5 py-1 text-xs font-medium border transition-colors ${
                      brand === b
                        ? "border-black bg-black text-white shadow-sm"
                        : "border-gray-200 bg-gray-50 text-gray-700 hover:border-gray-400 hover:bg-white"
                    }`}
                  >
                    {b}
                  </button>
                ))}
              </div>
            </div>

            {brand === "Other" && (
              <div className="space-y-1 p-3 bg-gray-50 border border-gray-200">
                <label className="text-xs font-medium text-gray-700">Specify Custom Manufacturer / Brand *</label>
                <input
                  type="text"
                  required
                  placeholder="Enter custom brand name"
                  value={customBrand}
                  onChange={(e) => setCustomBrand(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none bg-white"
                />
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-gray-100">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Original Purchase Date (Approx.)</label>
                <input
                  type="date"
                  value={purchaseDate}
                  onChange={(e) => setPurchaseDate(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Expected Selling Price (₹) *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. ₹3,50,000"
                  value={expectedPrice}
                  onChange={(e) => setExpectedPrice(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Condition & Verification */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Section 2</span>
                <h3 className="text-lg font-bold text-gray-950">
                  {tier === "sealed-pack" && "Sealed Pack Verification & Warranty"}
                  {tier === "open-box" && "Open Box & Demo Inspection"}
                  {tier === "pre-owned" && "Pre-Owned Condition & Service History"}
                </h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 bg-black text-white uppercase text-[10px] tracking-wider">
                {tier.replace("-", " ")}
              </span>
            </div>

            {/* Option 1: Sealed Pack */}
            {tier === "sealed-pack" && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-3 border border-gray-200 bg-gray-50 space-y-1.5">
                    <span className="text-xs font-medium text-gray-700">Manufacturer Seal Intact? *</span>
                    <div className="flex gap-4 text-xs pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-900">
                        <input
                          type="radio"
                          name="seal"
                          checked={sealIntact}
                          onChange={() => setSealIntact(true)}
                        />
                        <span>Yes, 100% Intact</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-900">
                        <input
                          type="radio"
                          name="seal"
                          checked={!sealIntact}
                          onChange={() => setSealIntact(false)}
                        />
                        <span>No / Broken</span>
                      </label>
                    </div>
                  </div>

                  <div className="p-3 border border-gray-200 bg-gray-50 space-y-1.5">
                    <span className="text-xs font-medium text-gray-700">Has Box Ever Been Opened? *</span>
                    <div className="flex gap-4 text-xs pt-1">
                      <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-900">
                        <input
                          type="radio"
                          name="opened"
                          checked={!boxEverOpened}
                          onChange={() => setBoxEverOpened(false)}
                        />
                        <span>Never Opened (Factory Sealed)</span>
                      </label>
                      <label className="flex items-center gap-1.5 cursor-pointer font-medium text-gray-900">
                        <input
                          type="radio"
                          name="opened"
                          checked={boxEverOpened}
                          onChange={() => setBoxEverOpened(true)}
                        />
                        <span>Yes, Opened Once</span>
                      </label>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Invoice Status</label>
                    <select
                      value={invoiceStatus}
                      onChange={(e) => setInvoiceStatus(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Original GST Invoice Available">Original GST Invoice Available</option>
                      <option value="Retail Purchase Bill Available">Retail Bill Available</option>
                      <option value="No Bill Available">No Bill Available</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Warranty Status</label>
                    <select
                      value={warrantyStatus}
                      onChange={(e) => setWarrantyStatus(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Full Official Manufacturer Warranty">Full Unregistered Warranty</option>
                      <option value="Active Official Warranty">Active Registered Warranty</option>
                      <option value="Expired Warranty">Expired / Grey Market</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Packaging Condition</label>
                    <select
                      value={packagingCondition}
                      onChange={(e) => setPackagingCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Factory Sealed / Pristine">Factory Sealed / Pristine</option>
                      <option value="Minor Shelf Wear">Minor Shelf Wear</option>
                      <option value="Dent on Box">Dent on Outer Box</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Option 2: Open Box */}
            {tier === "open-box" && (
              <div className="space-y-4">
                <div className="p-3 bg-amber-50 border border-amber-200 text-xs text-amber-900">
                  <strong>Open Box Standard:</strong> Equipment has been unboxed for demo, display, or customs inspection, but remains in unused or mint cosmetic condition.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Open Box Reason / Origin *</label>
                    <select
                      value={openBoxOrigin}
                      onChange={(e) => setOpenBoxOrigin(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Showroom Display Unit (Zero Field Use)">Showroom Display Unit (Zero Field Use)</option>
                      <option value="Customer Return - Box Opened Only">Customer Return - Box Opened Only</option>
                      <option value="Opened for Customs / Import Verification">Opened for Customs / Import Verification</option>
                      <option value="Review / Photography Demo">Review / Unboxing Demo Unit</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Physical Condition *</label>
                    <select
                      value={physicalCondition}
                      onChange={(e) => setPhysicalCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Flawless / Mint Condition">Flawless / Pristine Mint (10/10)</option>
                      <option value="Minor Micro-Marks / Normal Studio Wear">Near Mint (9.5/10 - Only minor handling marks)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Functional Testing</label>
                    <select
                      value={functionalCondition}
                      onChange={(e) => setFunctionalCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="100% Operational & Calibrated">100% Operational & Calibrated</option>
                      <option value="Tested working">Tested Working Normal</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Invoice Status</label>
                    <select
                      value={invoiceStatus}
                      onChange={(e) => setInvoiceStatus(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Original GST Invoice Available">Original GST Invoice Available</option>
                      <option value="Retail Bill Available">Retail Bill Available</option>
                      <option value="Expired / No Bill">Expired / No Bill</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Packaging & Inserts</label>
                    <select
                      value={packagingCondition}
                      onChange={(e) => setPackagingCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Complete Original Box & Inserts">Complete Original Box & Inserts</option>
                      <option value="Original Box with Minor Wear">Original Box with Minor Wear</option>
                      <option value="Repackaged in Safe Box">Repackaged in Safe Box</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Included Accessories *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. All factory cables, power supply, manual, top handle, original strap"
                    value={accessoriesIncluded}
                    onChange={(e) => setAccessoriesIncluded(e.target.value)}
                    className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Option 3: Pre-Owned */}
            {tier === "pre-owned" && (
              <div className="space-y-4">
                <div className="p-3 bg-zinc-100 border border-zinc-200 text-xs text-zinc-800">
                  <strong>Pre-Owned Diagnostics:</strong> Please declare true shutter count, operating hours, and cosmetic blemishes to receive an accurate, instant valuation.
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">
                      Usage Details (Operating Hours or Shutter Count) *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. ~24,000 shutter actuations or ~150 operational hours"
                      value={usageDescription}
                      onChange={(e) => setUsageDescription(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Physical Cosmetic Grade *</label>
                    <select
                      value={physicalCondition}
                      onChange={(e) => setPhysicalCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Flawless / Mint Condition">Grade A+ (Mint / Minimal marks)</option>
                      <option value="Minor Micro-Marks / Normal Studio Wear">Grade A (Minor micro-marks / Normal studio use)</option>
                      <option value="Visible Cosmetic Scuffs">Grade B (Visible body scuffs / 100% functional)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Sensor & Functional Condition</label>
                    <select
                      value={functionalCondition}
                      onChange={(e) => setFunctionalCondition(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="100% Operational & Calibrated">100% Operational & Clean Sensor</option>
                      <option value="Operational with minor quirk">Operational with minor quirk</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Repair History</label>
                    <select
                      value={repairHistory}
                      onChange={(e) => setRepairHistory(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Never Repaired / Original Components">Never Repaired / 100% Original</option>
                      <option value="Brand Authorized Service">Brand Authorized Service</option>
                      <option value="Third-Party Technician Repaired">Third-Party Repaired</option>
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Invoice Status</label>
                    <select
                      value={invoiceStatus}
                      onChange={(e) => setInvoiceStatus(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    >
                      <option value="Original GST Invoice Available">Original GST Invoice Available</option>
                      <option value="Retail Bill Available">Retail Bill Available</option>
                      <option value="Expired / No Bill">Expired / No Bill</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Included Accessories & Extras *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 3 batteries, dual charger, cage, original box, neck strap"
                    value={accessoriesIncluded}
                    onChange={(e) => setAccessoriesIncluded(e.target.value)}
                    className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                  />
                </div>
              </div>
            )}

            {/* Drone Specific Questions */}
            {category === "drones" && (
              <div className="pt-4 border-t border-gray-200 space-y-4 bg-gray-50 p-4">
                <span className="text-xs font-bold text-gray-900 uppercase">
                  Additional Drone Diagnostics
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Flight Hours</label>
                    <input
                      type="text"
                      placeholder="e.g. 8.5 Hours"
                      value={droneFlightHours}
                      onChange={(e) => setDroneFlightHours(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Battery Count & Health</label>
                    <input
                      type="text"
                      placeholder="e.g. 4 batteries, under 15 cycles"
                      value={droneBatteryHealth}
                      onChange={(e) => setDroneBatteryHealth(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Remote Controller</label>
                    <input
                      type="text"
                      placeholder="e.g. DJI RC Plus"
                      value={droneControllerModel}
                      onChange={(e) => setDroneControllerModel(e.target.value)}
                      className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-medium text-gray-700">Crash / Hard Landing History</label>
                  <input
                    type="text"
                    placeholder="e.g. Zero crashes, original arms and props"
                    value={droneCrashHistory}
                    onChange={(e) => setDroneCrashHistory(e.target.value)}
                    className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Multiple Image Upload Experience */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-gray-400 uppercase">Section 3</span>
                <h3 className="text-lg font-bold text-gray-950">Photographs & Video</h3>
              </div>
              <span className="text-xs text-gray-400 font-mono">Private upload</span>
            </div>

            <p className="text-xs text-gray-500">
              Please upload clear photos showing serial numbers, body all around, lens mount/sensor,
              and accessories.
            </p>

            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                handleFiles(e.dataTransfer.files);
              }}
              onClick={() => fileInputRef.current?.click()}
              className={`p-8 border-2 border-dashed text-center flex flex-col items-center justify-center gap-3 cursor-pointer transition-colors ${
                isDragging
                  ? "border-black bg-gray-50"
                  : "border-gray-300 hover:border-gray-500 hover:bg-gray-50"
              }`}
            >
              <input
                ref={fileInputRef}
                type="file"
                multiple
                accept="image/jpeg,image/png,image/webp,video/mp4"
                onChange={(e) => handleFiles(e.target.files)}
                className="hidden"
              />
              <UploadCloud className="w-8 h-8 text-gray-400" />
              <div className="text-xs font-medium text-gray-700">
                Drag and drop photos here, or <span className="text-black underline">browse files</span>
              </div>
              <div className="text-[11px] text-gray-400">Supports JPEG, PNG, WebP, MP4 (Max 25MB each)</div>
            </div>

            {/* Thumbnail Preview Grid */}
            {mediaList.length > 0 && (
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs text-gray-500 font-medium">
                  <span>Selected Files ({mediaList.length})</span>
                  <button
                    type="button"
                    onClick={() => setMediaList([])}
                    className="text-black hover:underline"
                  >
                    Clear All
                  </button>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {mediaList.map((item, idx) => (
                    <div
                      key={idx}
                      className="relative border border-gray-200 bg-gray-50 overflow-hidden"
                    >
                      {item.type === "image" ? (
                        <div className="h-24 relative">
                          <img
                            src={item.previewUrl}
                            alt={item.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ) : (
                        <div className="h-24 flex flex-col items-center justify-center bg-gray-200 text-gray-700">
                          <Video className="w-6 h-6 mb-1 text-gray-500" />
                          <span className="text-[10px]">Video File</span>
                        </div>
                      )}

                      <div className="p-1.5 flex items-center justify-between text-[10px] text-gray-600 bg-white">
                        <span className="truncate max-w-[80px]">{item.name}</span>
                        <span>{item.size}</span>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeMedia(idx);
                        }}
                        className="absolute top-1 right-1 p-1 bg-black text-white hover:bg-red-600 transition-colors"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Contact Details */}
          <div className="border border-gray-200 bg-white p-6 space-y-4">
            <div className="border-b border-gray-100 pb-3">
              <span className="text-xs font-bold text-gray-400 uppercase">Section 4</span>
              <h3 className="text-lg font-bold text-gray-950">Contact & Location</h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alok Singhania"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-700">Mobile Number (WhatsApp) *</label>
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
                  placeholder="alok@example.com"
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
                  placeholder="e.g. New Delhi"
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
                Certified physical inspection before final payout.
              </span>
              <button
                type="submit"
                disabled={submitting}
                className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 disabled:opacity-50 transition-colors"
              >
                {submitting ? "Submitting..." : "Submit for Valuation"}
              </button>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}

export default function SellPage() {
  return (
    <div className="bg-white text-gray-900 min-h-screen">
      <section className="border-b border-gray-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Liquidation
          </span>
          <h1 className="text-3xl font-extrabold text-gray-950 tracking-tight">
            Sell Equipment
          </h1>
          <p className="text-sm text-gray-600 max-w-xl">
            Submit your sealed-pack, open-box or pre-owned equipment for direct institutional valuation.
          </p>
        </div>
      </section>

      <Suspense fallback={<div className="p-12 text-center text-sm text-gray-500">Loading form...</div>}>
        <SellFormContent />
      </Suspense>
    </div>
  );
}
