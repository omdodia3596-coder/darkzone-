"use server";

import { z } from "zod";
import { createBuyEnquiry, createSellSubmission, createContactMessage } from "@/lib/data-service";
import { ProductCategory, ConditionPreference, SellConditionTier } from "@/lib/types";

// Buy Validation Schema
const buySchema = z.object({
  category: z.enum(["drones", "cameras", "lenses", "photography", "gimbals", "video"]),
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model requirement is required"),
  conditionPreference: z.enum(["new", "pre-owned", "either"]),
  budgetRange: z.string().min(1, "Budget range is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  additionalRequirements: z.string().optional(),
  categorySpecifics: z.record(z.string(), z.any()).optional(),
});

export async function submitBuyEnquiryAction(data: any) {
  try {
    const validated = buySchema.parse(data);

    const enquiry = await createBuyEnquiry({
      category: validated.category as ProductCategory,
      brand: validated.brand,
      model: validated.model,
      conditionPreference: validated.conditionPreference as ConditionPreference,
      budgetRange: validated.budgetRange,
      city: validated.city,
      state: validated.state,
      fullName: validated.fullName,
      mobile: validated.mobile,
      email: validated.email || undefined,
      additionalRequirements: validated.additionalRequirements || undefined,
      categorySpecifics: validated.categorySpecifics || undefined,
    });

    return {
      success: true,
      referenceNumber: enquiry.referenceNumber,
      message: "Buy enquiry successfully registered with our corporate desk.",
    };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues.map((i) => i.message).join(", "),
      };
    }
    return {
      success: false,
      error: error?.message || "Failed to submit enquiry. Please try again.",
    };
  }
}

// Sell Validation Schema
const sellSchema = z.object({
  conditionTier: z.enum(["sealed-pack", "open-box", "pre-owned"]),
  category: z.enum(["drones", "cameras", "lenses", "photography", "gimbals", "video"]),
  brand: z.string().min(1, "Brand is required"),
  model: z.string().min(1, "Model is required"),
  purchaseDate: z.string().optional(),
  expectedPrice: z.string().min(1, "Expected price is required"),
  city: z.string().min(1, "City is required"),
  state: z.string().min(1, "State is required"),
  fullName: z.string().min(2, "Full name must be at least 2 characters"),
  mobile: z.string().min(10, "Valid mobile number is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),

  sealIntact: z.boolean().optional(),
  boxEverOpened: z.boolean().optional(),
  invoiceStatus: z.string().optional(),
  warrantyStatus: z.string().optional(),
  packagingCondition: z.string().optional(),
  usageDescription: z.string().optional(),
  physicalCondition: z.string().optional(),
  functionalCondition: z.string().optional(),
  repairHistory: z.string().optional(),
  accessoriesIncluded: z.string().optional(),

  droneFlightHours: z.string().optional(),
  droneBatteryCount: z.string().optional(),
  droneBatteryHealth: z.string().optional(),
  droneControllerModel: z.string().optional(),
  droneCrashHistory: z.string().optional(),
  droneFirmwareCareInfo: z.string().optional(),

  mediaUrls: z.array(z.string()).default([]),
});

export async function submitSellSubmissionAction(data: any) {
  try {
    const validated = sellSchema.parse(data);

    const submission = await createSellSubmission({
      conditionTier: validated.conditionTier as SellConditionTier,
      category: validated.category as ProductCategory,
      brand: validated.brand,
      model: validated.model,
      purchaseDate: validated.purchaseDate || undefined,
      expectedPrice: validated.expectedPrice,
      city: validated.city,
      state: validated.state,
      fullName: validated.fullName,
      mobile: validated.mobile,
      email: validated.email || undefined,

      sealIntact: validated.sealIntact,
      boxEverOpened: validated.boxEverOpened,
      invoiceStatus: validated.invoiceStatus,
      warrantyStatus: validated.warrantyStatus,
      packagingCondition: validated.packagingCondition,
      usageDescription: validated.usageDescription,
      physicalCondition: validated.physicalCondition,
      functionalCondition: validated.functionalCondition,
      repairHistory: validated.repairHistory,
      accessoriesIncluded: validated.accessoriesIncluded,

      droneFlightHours: validated.droneFlightHours,
      droneBatteryCount: validated.droneBatteryCount,
      droneBatteryHealth: validated.droneBatteryHealth,
      droneControllerModel: validated.droneControllerModel,
      droneCrashHistory: validated.droneCrashHistory,
      droneFirmwareCareInfo: validated.droneFirmwareCareInfo,

      mediaUrls: validated.mediaUrls,
    });

    return {
      success: true,
      referenceNumber: submission.referenceNumber,
      message: "Equipment details registered for technical audit and valuation.",
    };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues.map((i) => i.message).join(", "),
      };
    }
    return {
      success: false,
      error: error?.message || "Failed to submit equipment. Please try again.",
    };
  }
}

// Contact Message Validation Schema
const contactSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().min(10, "Valid phone number is required"),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  subject: z.string().min(1, "Subject is required"),
  message: z.string().min(5, "Message must be at least 5 characters"),
});

export async function submitContactAction(data: any) {
  try {
    const validated = contactSchema.parse(data);

    const msg = await createContactMessage({
      name: validated.name,
      phone: validated.phone,
      email: validated.email || undefined,
      subject: validated.subject,
      message: validated.message,
    });

    return {
      success: true,
      referenceNumber: msg.referenceNumber,
      message: "Your inquiry has been successfully delivered to our corporate trading desk.",
    };
  } catch (error: any) {
    if (error instanceof z.ZodError) {
      return {
        success: false,
        error: error.issues.map((i) => i.message).join(", "),
      };
    }
    return {
      success: false,
      error: error?.message || "Failed to deliver message. Please try again.",
    };
  }
}
