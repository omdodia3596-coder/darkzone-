"use server";

import { cookies } from "next/headers";
import {
  getBuyEnquiries,
  getSellSubmissions,
  getContactMessages,
  updateBuyEnquiry,
  updateSellSubmission,
  getDashboardStats,
} from "@/lib/data-service";
import { BuyStatus, SellStatus } from "@/lib/types";
import { supabase } from "@/lib/supabase";

const SESSION_COOKIE_NAME = "darkzone_admin_session";
const MASTER_USERNAME = process.env.ADMIN_USERNAME || "ADMIN";
const MASTER_PASSWORD = process.env.ADMIN_PASSWORD || "OLXDRONEBUYER";
const MASTER_EMAIL = process.env.ADMIN_EMAIL || "darkzone.techn@gmail.com";
const MASTER_FALLBACK_PASSWORD = "DarkzoneTrading2016#";

export async function adminLoginAction(formData: FormData) {
  const username = (formData.get("username") || formData.get("email") || "") as string;
  const password = formData.get("password") as string;

  if (!username || !password) {
    return { success: false, error: "Username and password are required." };
  }

  const cleanUser = username.toLowerCase().trim();

  // 1. Check configured credentials: ADMIN / OLXDRONEBUYER
  if (
    (cleanUser === MASTER_USERNAME.toLowerCase().trim() && password === MASTER_PASSWORD) ||
    (cleanUser === "admin" && password === "OLXDRONEBUYER") ||
    (cleanUser === MASTER_EMAIL.toLowerCase().trim() && password === MASTER_FALLBACK_PASSWORD)
  ) {
    const cookieStore = await cookies();
    cookieStore.set(SESSION_COOKIE_NAME, `admin-session-${Date.now()}`, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7,
      path: "/",
    });
    return { success: true };
  }

  // 2. Try Supabase Auth if configured
  if (supabase && cleanUser.includes("@")) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: username,
        password,
      });
      if (!error && data.user) {
        const cookieStore = await cookies();
        cookieStore.set(SESSION_COOKIE_NAME, data.session?.access_token || "authenticated", {
          httpOnly: true,
          secure: process.env.NODE_ENV === "production",
          sameSite: "lax",
          maxAge: 60 * 60 * 24 * 7, // 7 days
          path: "/",
        });
        return { success: true };
      }
    } catch (e) {
      console.warn("Supabase auth check failed:", e);
    }
  }

  return { success: false, error: "Invalid corporate administrative credentials." };
}

export async function adminLogoutAction() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE_NAME);
  return { success: true };
}

export async function checkAdminAuth(): Promise<boolean> {
  const cookieStore = await cookies();
  const session = cookieStore.get(SESSION_COOKIE_NAME);
  return Boolean(session?.value);
}

export async function getAdminData() {
  const isAuth = await checkAdminAuth();
  if (!isAuth) {
    throw new Error("Unauthorized access");
  }

  const [stats, buyList, sellList, contactList] = await Promise.all([
    getDashboardStats(),
    getBuyEnquiries(),
    getSellSubmissions(),
    getContactMessages(),
  ]);

  return {
    stats,
    buyList,
    sellList,
    contactList,
  };
}

export async function updateBuyEnquiryAction(
  id: string,
  updates: {
    status: BuyStatus;
    internalNotes?: string;
    quotationAmount?: string;
  }
) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) throw new Error("Unauthorized");

  const updated = await updateBuyEnquiry(id, updates);
  return { success: true, updated };
}

export async function updateSellSubmissionAction(
  id: string,
  updates: {
    status: SellStatus;
    internalNotes?: string;
    inspectionResults?: string;
    offerAmount?: string;
  }
) {
  const isAuth = await checkAdminAuth();
  if (!isAuth) throw new Error("Unauthorized");

  const updated = await updateSellSubmission(id, updates);
  return { success: true, updated };
}
