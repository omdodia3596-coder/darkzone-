export type ProductCategory =
  | "drones"
  | "cameras"
  | "lenses"
  | "photography"
  | "gimbals"
  | "video";

export type ConditionPreference = "new" | "pre-owned" | "either";

export type SellConditionTier = "sealed-pack" | "open-box" | "pre-owned";

export type BuyStatus =
  | "New"
  | "Contacted"
  | "Requirement Confirmed"
  | "Quoted"
  | "Negotiation"
  | "Converted"
  | "Closed";

export type SellStatus =
  | "New"
  | "Under Review"
  | "Verification"
  | "Offer Sent"
  | "Negotiation"
  | "Purchased"
  | "Rejected"
  | "Archived";

export interface ContactMessage {
  id: string;
  referenceNumber: string;
  createdAt: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  status: "New" | "Replied" | "Archived";
}

export interface BuyEnquiry {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: BuyStatus;
  category: ProductCategory;
  brand: string;
  model: string;
  conditionPreference: ConditionPreference;
  budgetRange: string;
  city: string;
  state: string;
  fullName: string;
  mobile: string;
  email?: string;
  additionalRequirements?: string;
  categorySpecifics?: Record<string, any>;
  internalNotes?: string;
  quotationAmount?: string;
}

export interface SellSubmission {
  id: string;
  referenceNumber: string;
  createdAt: string;
  status: SellStatus;
  conditionTier: SellConditionTier;
  category: ProductCategory;
  brand: string;
  model: string;
  purchaseDate?: string;
  expectedPrice: string;
  city: string;
  state: string;
  fullName: string;
  mobile: string;
  email?: string;

  // Specifics
  sealIntact?: boolean;
  boxEverOpened?: boolean;
  invoiceStatus?: string;
  warrantyStatus?: string;
  packagingCondition?: string;
  usageDescription?: string;
  physicalCondition?: string;
  functionalCondition?: string;
  repairHistory?: string;
  accessoriesIncluded?: string;

  // Drone specific
  droneFlightHours?: string;
  droneBatteryCount?: string;
  droneBatteryHealth?: string;
  droneControllerModel?: string;
  droneCrashHistory?: string;
  droneFirmwareCareInfo?: string;

  // Uploaded media files (stored privately)
  mediaUrls: string[];

  // Admin notes
  internalNotes?: string;
  inspectionResults?: string;
  offerAmount?: string;
}

export const INDIAN_STATES = [
  "Andhra Pradesh",
  "Arunachal Pradesh",
  "Assam",
  "Bihar",
  "Chhattisgarh",
  "Goa",
  "Gujarat",
  "Haryana",
  "Himachal Pradesh",
  "Jharkhand",
  "Karnataka",
  "Kerala",
  "Madhya Pradesh",
  "Maharashtra",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Odisha",
  "Punjab",
  "Rajasthan",
  "Sikkim",
  "Tamil Nadu",
  "Telangana",
  "Tripura",
  "Uttar Pradesh",
  "Uttarakhand",
  "West Bengal",
  "Delhi-NCR",
  "Chandigarh",
  "Jammu and Kashmir",
  "Ladakh",
  "Puducherry",
];

export const CATEGORY_BRANDS: Record<ProductCategory, string[]> = {
  drones: ["DJI", "Autel Robotics", "Freefly Systems", "Skydio", "Yuneec", "Other"],
  cameras: ["Sony", "ARRI", "RED Digital Cinema", "Canon", "Leica", "Blackmagic Design", "Fujifilm", "Panasonic", "Other"],
  lenses: ["ZEISS", "Cooke Optics", "Angénieux", "Canon Cine", "Sigma Cine", "Sony G Master", "Fujinon", "Leica Cine", "Other"],
  photography: ["Profoto", "Broncolor", "Aputure", "Nanlite", "Elinchrom", "Godox Pro", "Manfrotto", "Other"],
  gimbals: ["DJI Pro", "Freefly MōVI", "Tilta", "Steadicam", "Zhiyun Pro", "Easyrig", "Other"],
  video: ["Teradek", "SmallHD", "Atomos", "Blackmagic Design", "Sound Devices", "Sennheiser Pro", "Hollyland", "Other"],
};
