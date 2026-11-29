import fs from "fs";
import path from "path";
import os from "os";
import { BuyEnquiry, SellSubmission, ContactMessage, BuyStatus, SellStatus } from "./types";
import { supabaseAdmin, isSupabaseConfigured } from "./supabase";

// Use writable /tmp in serverless environments (AWS Lambda / Netlify / Vercel)
const IS_SERVERLESS = Boolean(
  process.env.NETLIFY ||
  process.env.AWS_LAMBDA_FUNCTION_NAME ||
  process.env.VERCEL
);
const DATA_DIR = IS_SERVERLESS
  ? path.join(os.tmpdir(), "darkzone-data")
  : path.join(process.cwd(), ".data");
const DATA_FILE = path.join(DATA_DIR, "submissions.json");
const LOCAL_FALLBACK_FILE = path.join(process.cwd(), ".data", "submissions.json");

interface LocalDataStore {
  buyEnquiries: BuyEnquiry[];
  sellSubmissions: SellSubmission[];
  contactMessages?: ContactMessage[];
}

declare global {
  var __darkzone_store: LocalDataStore | undefined;
}

const INITIAL_DATA: LocalDataStore = {
  buyEnquiries: [
    {
      id: "buy-101",
      referenceNumber: "DZ-BUY-89214",
      createdAt: new Date(Date.now() - 3600000 * 24).toISOString(),
      status: "Requirement Confirmed",
      category: "drones",
      brand: "DJI",
      model: "Matrice 350 RTK + Zenmuse H20T",
      conditionPreference: "either",
      budgetRange: "₹8,00,000 - ₹12,00,000",
      city: "Bengaluru",
      state: "Karnataka",
      fullName: "Anand R. Verma",
      mobile: "+91 98450 12890",
      email: "anand.verma@aerogeo.in",
      additionalRequirements: "Need dual controller package and at least 4 TB65 flight batteries.",
      internalNotes: "Verified company registration. Reached out to Delhi rental fleet holding 2 surplus units.",
      quotationAmount: "₹9,80,000",
    },
    {
      id: "buy-102",
      referenceNumber: "DZ-BUY-89215",
      createdAt: new Date(Date.now() - 3600000 * 12).toISOString(),
      status: "New",
      category: "cameras",
      brand: "Sony",
      model: "Sony FX6 Cinema Line Body",
      conditionPreference: "pre-owned",
      budgetRange: "₹3,50,000 - ₹4,20,000",
      city: "Mumbai",
      state: "Maharashtra",
      fullName: "Rohit Deshmukh",
      mobile: "+91 98200 44321",
      email: "rohit@luminafilms.com",
      additionalRequirements: "Prefer shutter hours under 300 hrs. Need original top handle and grip.",
    },
    {
      id: "buy-103",
      referenceNumber: "DZ-BUY-89216",
      createdAt: new Date(Date.now() - 3600000 * 48).toISOString(),
      status: "Quoted",
      category: "lenses",
      brand: "Cooke Optics",
      model: "Cooke SP3 Full Frame Prime Set (32/50/75mm)",
      conditionPreference: "new",
      budgetRange: "₹12,00,000 - ₹15,00,000",
      city: "Hyderabad",
      state: "Telangana",
      fullName: "Sanjay Reddy",
      mobile: "+91 99890 55123",
      email: "sanjay@deccanproductions.com",
      additionalRequirements: "Sony E-mount with RF conversion shims.",
      internalNotes: "Quotation sent via corporate WhatsApp desk. Pending client director review.",
      quotationAmount: "₹13,50,000",
    },
  ],
  sellSubmissions: [
    {
      id: "sell-201",
      referenceNumber: "DZ-SELL-47201",
      createdAt: new Date(Date.now() - 3600000 * 18).toISOString(),
      status: "Verification",
      conditionTier: "open-box",
      category: "drones",
      brand: "DJI",
      model: "DJI Inspire 3 Cinema UAV Combo",
      purchaseDate: "2024-03-15",
      expectedPrice: "₹11,00,000",
      city: "New Delhi",
      state: "Delhi-NCR",
      fullName: "Karan Malhotra",
      mobile: "+91 98110 99882",
      email: "karan@skycinemaworks.com",
      usageDescription: "Tested for one 3-day commercial shoot. Under 8 total flight hours.",
      physicalCondition: "Mint / Flawless",
      functionalCondition: "100% operational, Zenmuse X9-8K Air flawless",
      invoiceStatus: "Original GST Invoice Available",
      warrantyStatus: "Active Official DJI Warranty",
      accessoriesIncluded: "RC Plus, 6x TB51 batteries, dual charging hub, original flight case",
      droneFlightHours: "7.4 Hours",
      droneBatteryCount: "6 Batteries",
      droneBatteryHealth: "All cells 99% health, under 5 cycles",
      droneControllerModel: "DJI RC Plus",
      droneCrashHistory: "Zero incidents or repairs. Never grounded.",
      droneFirmwareCareInfo: "DJI Care Pro active until March 2025.",
      mediaUrls: [
        "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80",
      ],
      internalNotes: "Delhi inspector scheduled for serial audit tomorrow 11 AM.",
      inspectionResults: "Preliminary photo audit verified. Serial: 1581F6JDA0129",
      offerAmount: "₹10,25,000",
    },
    {
      id: "sell-202",
      referenceNumber: "DZ-SELL-47202",
      createdAt: new Date(Date.now() - 3600000 * 6).toISOString(),
      status: "New",
      conditionTier: "sealed-pack",
      category: "cameras",
      brand: "Canon",
      model: "Canon Cinema EOS C70 (RF Mount)",
      purchaseDate: "2024-08-10",
      expectedPrice: "₹3,75,000",
      city: "Chennai",
      state: "Tamil Nadu",
      fullName: "M. Karthik",
      mobile: "+91 94440 33211",
      email: "karthik.m@lenshouse.in",
      sealIntact: true,
      boxEverOpened: false,
      invoiceStatus: "Indian Authorized Dealer Invoice with GST",
      warrantyStatus: "Full Unregistered 2-Year Manufacturer Warranty",
      packagingCondition: "Pristine factory shrink wrap intact",
      mediaUrls: [
        "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1200&q=80",
      ],
    },
    {
      id: "sell-203",
      referenceNumber: "DZ-SELL-47203",
      createdAt: new Date(Date.now() - 3600000 * 72).toISOString(),
      status: "Purchased",
      conditionTier: "pre-owned",
      category: "gimbals",
      brand: "DJI Pro",
      model: "Ronin 4D 6K Combo + Wireless Video Transmitter",
      purchaseDate: "2023-05-20",
      expectedPrice: "₹4,20,000",
      city: "Kolkata",
      state: "West Bengal",
      fullName: "Debanjan Sen",
      mobile: "+91 98300 77654",
      usageDescription: "Corporate video studio use. 14 months of studio shoots.",
      physicalCondition: "Light cosmetic wear on base plate, all axis motors clean.",
      functionalCondition: "Laser LiDAR rangefinder calibrated, all axes smooth.",
      invoiceStatus: "Invoice Available",
      warrantyStatus: "Expired",
      accessoriesIncluded: "High-bright monitor, hand grips, 1TB PROSSD, 4x TB50 batteries",
      mediaUrls: [
        "https://images.unsplash.com/photo-1512790182412-b19e6d62bc39?auto=format&fit=crop&w=1200&q=80",
      ],
      internalNotes: "Physical inspection passed in Kolkata. Payment settled ₹3,90,000.",
      inspectionResults: "Passed all motor stress tests and wireless latency check.",
      offerAmount: "₹3,90,000",
    },
  ],
  contactMessages: [
    {
      id: "msg-101",
      referenceNumber: "DZ-MSG-61021",
      createdAt: new Date(Date.now() - 3600000 * 8).toISOString(),
      name: "Siddharth Mehta",
      phone: "+91 98251 77410",
      email: "siddharth@ahmedabadcine.com",
      subject: "Fleet Drone Inspection & Valuation",
      message: "We have two DJI Matrice units coming off project in Sanand. Looking for direct valuation and handover next week.",
      status: "New",
    },
  ],
};

function ensureDataFile(): LocalDataStore {
  if (globalThis.__darkzone_store) {
    if (!globalThis.__darkzone_store.contactMessages) {
      globalThis.__darkzone_store.contactMessages = INITIAL_DATA.contactMessages || [];
    }
    return globalThis.__darkzone_store;
  }

  let store: LocalDataStore = INITIAL_DATA;

  try {
    if (fs.existsSync(DATA_FILE)) {
      const raw = fs.readFileSync(DATA_FILE, "utf-8");
      store = JSON.parse(raw);
    } else if (fs.existsSync(LOCAL_FALLBACK_FILE)) {
      const raw = fs.readFileSync(LOCAL_FALLBACK_FILE, "utf-8");
      store = JSON.parse(raw);
    }
  } catch (err) {
    console.warn("Could not read disk file, using initial data:", err);
    store = INITIAL_DATA;
  }

  if (!store.contactMessages) {
    store.contactMessages = INITIAL_DATA.contactMessages || [];
  }

  globalThis.__darkzone_store = store;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(store, null, 2), "utf-8");
  } catch (e) {
    // Expected on read-only environments; in-memory store remains active
  }

  return store;
}

function saveDataFile(data: LocalDataStore): void {
  globalThis.__darkzone_store = data;

  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.warn("Disk write deferred in serverless runtime, in-memory updated.");
  }
}

// ==================== BUY ENQUIRIES ====================

export async function createBuyEnquiry(
  payload: Omit<BuyEnquiry, "id" | "referenceNumber" | "createdAt" | "status">
): Promise<BuyEnquiry> {
  const id = `buy-${Date.now()}`;
  const randNum = Math.floor(10000 + Math.random() * 90000);
  const referenceNumber = `DZ-BUY-${randNum}`;
  const createdAt = new Date().toISOString();

  const enquiry: BuyEnquiry = {
    ...payload,
    id,
    referenceNumber,
    createdAt,
    status: "New",
  };

  // If Supabase is configured, also persist there
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      await supabaseAdmin.from("buy_enquiries").insert([
        {
          id,
          reference_number: referenceNumber,
          created_at: createdAt,
          status: "New",
          category: enquiry.category,
          brand: enquiry.brand,
          model: enquiry.model,
          condition_preference: enquiry.conditionPreference,
          budget_range: enquiry.budgetRange,
          city: enquiry.city,
          state: enquiry.state,
          full_name: enquiry.fullName,
          mobile: enquiry.mobile,
          email: enquiry.email || null,
          additional_requirements: enquiry.additionalRequirements || null,
          category_specifics: enquiry.categorySpecifics || null,
        },
      ]);
    } catch (e) {
      console.warn("Supabase insert failed, maintaining local persistence:", e);
    }
  }

  // Local persistence guarantee
  const current = ensureDataFile();
  current.buyEnquiries.unshift(enquiry);
  saveDataFile(current);

  return enquiry;
}

export async function getBuyEnquiries(): Promise<BuyEnquiry[]> {
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("buy_enquiries")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          referenceNumber: d.reference_number,
          createdAt: d.created_at,
          status: d.status,
          category: d.category,
          brand: d.brand,
          model: d.model,
          conditionPreference: d.condition_preference,
          budgetRange: d.budget_range,
          city: d.city,
          state: d.state,
          fullName: d.full_name,
          mobile: d.mobile,
          email: d.email,
          additionalRequirements: d.additional_requirements,
          categorySpecifics: d.category_specifics,
          internalNotes: d.internal_notes,
          quotationAmount: d.quotation_amount,
        }));
      }
    } catch (e) {
      console.warn("Supabase fetch fallback:", e);
    }
  }

  const current = ensureDataFile();
  return current.buyEnquiries;
}

export async function updateBuyEnquiry(
  id: string,
  updates: Partial<Pick<BuyEnquiry, "status" | "internalNotes" | "quotationAmount">>
): Promise<BuyEnquiry | null> {
  const current = ensureDataFile();
  const index = current.buyEnquiries.findIndex((e) => e.id === id);

  if (index === -1) return null;

  current.buyEnquiries[index] = {
    ...current.buyEnquiries[index],
    ...updates,
  };
  saveDataFile(current);

  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const dbUpdates: any = {};
      if (updates.status) dbUpdates.status = updates.status;
      if (updates.internalNotes !== undefined) dbUpdates.internal_notes = updates.internalNotes;
      if (updates.quotationAmount !== undefined) dbUpdates.quotation_amount = updates.quotationAmount;
      await supabaseAdmin.from("buy_enquiries").update(dbUpdates).eq("id", id);
    } catch (e) {
      console.warn("Supabase update error:", e);
    }
  }

  return current.buyEnquiries[index];
}

// ==================== SELL SUBMISSIONS ====================

export async function createSellSubmission(
  payload: Omit<SellSubmission, "id" | "referenceNumber" | "createdAt" | "status">
): Promise<SellSubmission> {
  const id = `sell-${Date.now()}`;
  const randNum = Math.floor(10000 + Math.random() * 90000);
  const referenceNumber = `DZ-SELL-${randNum}`;
  const createdAt = new Date().toISOString();

  const submission: SellSubmission = {
    ...payload,
    id,
    referenceNumber,
    createdAt,
    status: "New",
  };

  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      await supabaseAdmin.from("sell_submissions").insert([
        {
          id,
          reference_number: referenceNumber,
          created_at: createdAt,
          status: "New",
          condition_tier: submission.conditionTier,
          category: submission.category,
          brand: submission.brand,
          model: submission.model,
          purchase_date: submission.purchaseDate || null,
          expected_price: submission.expectedPrice,
          city: submission.city,
          state: submission.state,
          full_name: submission.fullName,
          mobile: submission.mobile,
          email: submission.email || null,
          seal_intact: submission.sealIntact ?? null,
          box_ever_opened: submission.boxEverOpened ?? null,
          invoice_status: submission.invoiceStatus || null,
          warranty_status: submission.warrantyStatus || null,
          packaging_condition: submission.packagingCondition || null,
          usage_description: submission.usageDescription || null,
          physical_condition: submission.physicalCondition || null,
          functional_condition: submission.functionalCondition || null,
          repair_history: submission.repairHistory || null,
          accessories_included: submission.accessoriesIncluded || null,
          drone_flight_hours: submission.droneFlightHours || null,
          drone_battery_count: submission.droneBatteryCount || null,
          drone_battery_health: submission.droneBatteryHealth || null,
          drone_controller_model: submission.droneControllerModel || null,
          drone_crash_history: submission.droneCrashHistory || null,
          drone_firmware_care_info: submission.droneFirmwareCareInfo || null,
          media_urls: submission.mediaUrls,
        },
      ]);
    } catch (e) {
      console.warn("Supabase insert failed for sell submission:", e);
    }
  }

  const current = ensureDataFile();
  current.sellSubmissions.unshift(submission);
  saveDataFile(current);

  return submission;
}

export async function getSellSubmissions(): Promise<SellSubmission[]> {
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const { data, error } = await supabaseAdmin
        .from("sell_submissions")
        .select("*")
        .order("created_at", { ascending: false });

      if (!error && data && data.length > 0) {
        return data.map((d: any) => ({
          id: d.id,
          referenceNumber: d.reference_number,
          createdAt: d.created_at,
          status: d.status,
          conditionTier: d.condition_tier,
          category: d.category,
          brand: d.brand,
          model: d.model,
          purchaseDate: d.purchase_date,
          expectedPrice: d.expected_price,
          city: d.city,
          state: d.state,
          fullName: d.full_name,
          mobile: d.mobile,
          email: d.email,
          sealIntact: d.seal_intact,
          boxEverOpened: d.box_ever_opened,
          invoiceStatus: d.invoice_status,
          warrantyStatus: d.warranty_status,
          packagingCondition: d.packaging_condition,
          usageDescription: d.usage_description,
          physicalCondition: d.physical_condition,
          functionalCondition: d.functional_condition,
          repairHistory: d.repair_history,
          accessoriesIncluded: d.accessories_included,
          droneFlightHours: d.drone_flight_hours,
          droneBatteryCount: d.drone_battery_count,
          droneBatteryHealth: d.drone_battery_health,
          droneControllerModel: d.drone_controller_model,
          droneCrashHistory: d.drone_crash_history,
          droneFirmwareCareInfo: d.drone_firmware_care_info,
          mediaUrls: d.media_urls || [],
          internalNotes: d.internal_notes,
          inspectionResults: d.inspection_results,
          offerAmount: d.offer_amount,
        }));
      }
    } catch (e) {
      console.warn("Supabase fetch fallback for sell:", e);
    }
  }

  const current = ensureDataFile();
  return current.sellSubmissions;
}

export async function updateSellSubmission(
  id: string,
  updates: Partial<Pick<SellSubmission, "status" | "internalNotes" | "inspectionResults" | "offerAmount">>
): Promise<SellSubmission | null> {
  const current = ensureDataFile();
  const index = current.sellSubmissions.findIndex((e) => e.id === id);

  if (index === -1) return null;

  current.sellSubmissions[index] = {
    ...current.sellSubmissions[index],
    ...updates,
  };
  saveDataFile(current);

  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      const dbUpdates: any = {};
      if (updates.status) dbUpdates.status = updates.status;
      if (updates.internalNotes !== undefined) dbUpdates.internal_notes = updates.internalNotes;
      if (updates.inspectionResults !== undefined) dbUpdates.inspection_results = updates.inspectionResults;
      if (updates.offerAmount !== undefined) dbUpdates.offer_amount = updates.offerAmount;
      await supabaseAdmin.from("sell_submissions").update(dbUpdates).eq("id", id);
    } catch (e) {
      console.warn("Supabase update error:", e);
    }
  }

  return current.sellSubmissions[index];
}

// ==================== CONTACT MESSAGES ====================

export async function createContactMessage(
  payload: Omit<ContactMessage, "id" | "referenceNumber" | "createdAt" | "status">
): Promise<ContactMessage> {
  const id = `msg-${Date.now()}`;
  const randNum = Math.floor(10000 + Math.random() * 90000);
  const referenceNumber = `DZ-MSG-${randNum}`;
  const createdAt = new Date().toISOString();

  const msg: ContactMessage = {
    ...payload,
    id,
    referenceNumber,
    createdAt,
    status: "New",
  };

  const current = ensureDataFile();
  if (!current.contactMessages) {
    current.contactMessages = [];
  }
  current.contactMessages.unshift(msg);
  saveDataFile(current);

  return msg;
}

export async function getContactMessages(): Promise<ContactMessage[]> {
  const current = ensureDataFile();
  return current.contactMessages || [];
}

// ==================== STATS ====================

export async function getDashboardStats() {
  const buyList = await getBuyEnquiries();
  const sellList = await getSellSubmissions();
  const messagesList = await getContactMessages();

  const totalBuy = buyList.length;
  const totalSell = sellList.length;
  const totalMessages = messagesList.length;

  const sealedPackCount = sellList.filter((s) => s.conditionTier === "sealed-pack").length;
  const openBoxCount = sellList.filter((s) => s.conditionTier === "open-box").length;
  const preOwnedCount = sellList.filter((s) => s.conditionTier === "pre-owned").length;

  const pendingBuyReviews = buyList.filter((b) => b.status === "New" || b.status === "Contacted").length;
  const pendingSellReviews = sellList.filter((s) => s.status === "New" || s.status === "Under Review" || s.status === "Verification").length;

  const completedBuy = buyList.filter((b) => b.status === "Converted").length;
  const completedSell = sellList.filter((s) => s.status === "Purchased").length;

  return {
    totalBuy,
    totalSell,
    totalMessages,
    sealedPackCount,
    openBoxCount,
    preOwnedCount,
    pendingReviews: pendingBuyReviews + pendingSellReviews,
    completedTransactions: completedBuy + completedSell,
  };
}
