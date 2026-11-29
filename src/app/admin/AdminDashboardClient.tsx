"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { BuyEnquiry, SellSubmission, ContactMessage, BuyStatus, SellStatus } from "@/lib/types";
import {
  adminLogoutAction,
  updateBuyEnquiryAction,
  updateSellSubmissionAction,
} from "@/app/actions/admin";
import {
  LogOut,
  Search,
  X,
  ArrowRight,
  MessageSquare,
  Mail,
  Phone,
} from "lucide-react";

interface AdminDashboardClientProps {
  initialData: {
    stats: {
      totalBuy: number;
      totalSell: number;
      sealedPackCount: number;
      openBoxCount: number;
      preOwnedCount: number;
      pendingReviews: number;
      completedTransactions: number;
      totalMessages?: number;
    };
    buyList: BuyEnquiry[];
    sellList: SellSubmission[];
    contactList?: ContactMessage[];
  };
}

const BUY_STATUS_OPTIONS: BuyStatus[] = [
  "New",
  "Contacted",
  "Requirement Confirmed",
  "Quoted",
  "Negotiation",
  "Converted",
  "Closed",
];

const SELL_STATUS_OPTIONS: SellStatus[] = [
  "New",
  "Under Review",
  "Verification",
  "Offer Sent",
  "Negotiation",
  "Purchased",
  "Rejected",
  "Archived",
];

export default function AdminDashboardClient({ initialData }: AdminDashboardClientProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<"overview" | "buy" | "sell" | "messages">("overview");
  const [stats, setStats] = useState(initialData.stats);
  const [buyList, setBuyList] = useState(initialData.buyList);
  const [sellList, setSellList] = useState(initialData.sellList);
  const [contactList, setContactList] = useState<ContactMessage[]>(initialData.contactList || []);

  const [searchQuery, setSearchQuery] = useState("");
  const [buyStatusFilter, setBuyStatusFilter] = useState<string>("ALL");
  const [sellTierFilter, setSellTierFilter] = useState<string>("ALL");
  const [sellStatusFilter, setSellStatusFilter] = useState<string>("ALL");

  const [selectedBuy, setSelectedBuy] = useState<BuyEnquiry | null>(null);
  const [selectedSell, setSelectedSell] = useState<SellSubmission | null>(null);
  const [selectedContact, setSelectedContact] = useState<ContactMessage | null>(null);

  const [buyStatus, setBuyStatus] = useState<BuyStatus>("New");
  const [buyNotes, setBuyNotes] = useState("");
  const [buyQuote, setBuyQuote] = useState("");
  const [buyUpdating, setBuyUpdating] = useState(false);

  const [sellStatus, setSellStatus] = useState<SellStatus>("New");
  const [sellNotes, setSellNotes] = useState("");
  const [sellInspection, setSellInspection] = useState("");
  const [sellOffer, setSellOffer] = useState("");
  const [sellUpdating, setSellUpdating] = useState(false);

  const handleLogout = async () => {
    await adminLogoutAction();
    router.push("/admin/login");
    router.refresh();
  };

  const openBuyModal = (item: BuyEnquiry) => {
    setSelectedBuy(item);
    setBuyStatus(item.status);
    setBuyNotes(item.internalNotes || "");
    setBuyQuote(item.quotationAmount || "");
  };

  const saveBuyUpdates = async () => {
    if (!selectedBuy) return;
    setBuyUpdating(true);
    try {
      const res = await updateBuyEnquiryAction(selectedBuy.id, {
        status: buyStatus,
        internalNotes: buyNotes,
        quotationAmount: buyQuote,
      });
      if (res.success && res.updated) {
        setBuyList((prev) =>
          prev.map((item) => (item.id === selectedBuy.id ? (res.updated as BuyEnquiry) : item))
        );
        setSelectedBuy(res.updated as BuyEnquiry);
      }
    } catch (e) {
      alert("Failed to update enquiry.");
    } finally {
      setBuyUpdating(false);
    }
  };

  const openSellModal = (item: SellSubmission) => {
    setSelectedSell(item);
    setSellStatus(item.status);
    setSellNotes(item.internalNotes || "");
    setSellInspection(item.inspectionResults || "");
    setSellOffer(item.offerAmount || "");
  };

  const saveSellUpdates = async () => {
    if (!selectedSell) return;
    setSellUpdating(true);
    try {
      const res = await updateSellSubmissionAction(selectedSell.id, {
        status: sellStatus,
        internalNotes: sellNotes,
        inspectionResults: sellInspection,
        offerAmount: sellOffer,
      });
      if (res.success && res.updated) {
        setSellList((prev) =>
          prev.map((item) => (item.id === selectedSell.id ? (res.updated as SellSubmission) : item))
        );
        setSelectedSell(res.updated as SellSubmission);
      }
    } catch (e) {
      alert("Failed to update submission.");
    } finally {
      setSellUpdating(false);
    }
  };

  const filteredBuyList = buyList.filter((b) => {
    const matchesSearch =
      b.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = buyStatusFilter === "ALL" || b.status === buyStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredSellList = sellList.filter((s) => {
    const matchesSearch =
      s.referenceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.model.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.city.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTier = sellTierFilter === "ALL" || s.conditionTier === sellTierFilter;
    const matchesStatus = sellStatusFilter === "ALL" || s.status === sellStatusFilter;
    return matchesSearch && matchesTier && matchesStatus;
  });

  const filteredContactList = contactList.filter((c) => {
    const q = searchQuery.toLowerCase();
    return (
      c.referenceNumber.toLowerCase().includes(q) ||
      c.name.toLowerCase().includes(q) ||
      c.phone.toLowerCase().includes(q) ||
      Boolean(c.email && c.email.toLowerCase().includes(q)) ||
      (c.subject && c.subject.toLowerCase().includes(q)) ||
      c.message.toLowerCase().includes(q)
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col font-sans">
      {/* Top Bar */}
      <header className="bg-white border-b border-gray-200 px-4 sm:px-6 py-3.5 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-4">
            <BrandLogo />
            <span className="text-xs px-2 py-0.5 bg-gray-100 text-gray-600 font-mono">
              Operations
            </span>
          </div>
          <button
            onClick={handleLogout}
            className="text-xs font-semibold uppercase tracking-wider text-gray-600 hover:text-black flex items-center gap-1.5 py-1.5 px-3 border border-gray-300 hover:bg-gray-50"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex-1 w-full space-y-6">
        {/* Navigation Tabs */}
        <div className="flex items-center space-x-2 border-b border-gray-200 pb-3">
          <button
            onClick={() => setActiveTab("overview")}
            className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border transition-colors ${
              activeTab === "overview"
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab("buy")}
            className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border transition-colors flex items-center gap-2 ${
              activeTab === "buy"
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>Buy Enquiries</span>
            <span className="px-1.5 py-0.2 bg-gray-200 text-gray-800 text-[10px]">
              {buyList.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("sell")}
            className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border transition-colors flex items-center gap-2 ${
              activeTab === "sell"
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>Sell Submissions</span>
            <span className="px-1.5 py-0.2 bg-gray-200 text-gray-800 text-[10px]">
              {sellList.length}
            </span>
          </button>
          <button
            onClick={() => setActiveTab("messages")}
            className={`text-xs font-semibold uppercase tracking-wider px-3.5 py-2 border transition-colors flex items-center gap-2 ${
              activeTab === "messages"
                ? "bg-black text-white border-black"
                : "border-gray-300 text-gray-600 hover:bg-gray-100"
            }`}
          >
            <span>Customer Inquiries</span>
            <span className="px-1.5 py-0.2 bg-blue-100 text-blue-800 text-[10px] font-semibold">
              {contactList.length}
            </span>
          </button>
        </div>

        {/* 8 KPI Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Total Buy</div>
            <div className="text-xl font-bold text-gray-950 mt-1">{stats.totalBuy}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Total Sell</div>
            <div className="text-xl font-bold text-gray-950 mt-1">{stats.totalSell}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Inquiries</div>
            <div className="text-xl font-bold text-blue-700 mt-1">
              {stats.totalMessages ?? contactList.length}
            </div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Sealed Pack</div>
            <div className="text-xl font-bold text-gray-950 mt-1">{stats.sealedPackCount}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Open Box</div>
            <div className="text-xl font-bold text-gray-950 mt-1">{stats.openBoxCount}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Pre-Owned</div>
            <div className="text-xl font-bold text-gray-950 mt-1">{stats.preOwnedCount}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Pending Reviews</div>
            <div className="text-xl font-bold text-amber-700 mt-1">{stats.pendingReviews}</div>
          </div>
          <div className="p-3.5 border border-gray-200 bg-white">
            <div className="text-[10px] font-semibold text-gray-500 uppercase">Completed</div>
            <div className="text-xl font-bold text-emerald-700 mt-1">
              {stats.completedTransactions}
            </div>
          </div>
        </div>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Buy */}
            <div className="border border-gray-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-bold text-sm text-gray-950">Latest Buy Enquiries</h3>
                <button
                  onClick={() => setActiveTab("buy")}
                  className="text-xs text-gray-500 hover:text-black flex items-center gap-1"
                >
                  <span>View Table</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {buyList.slice(0, 4).map((b) => (
                  <div
                    key={b.id}
                    onClick={() => openBuyModal(b)}
                    className="py-2.5 flex items-center justify-between cursor-pointer hover:bg-gray-50 px-1"
                  >
                    <div>
                      <div className="font-semibold text-gray-900">{b.model}</div>
                      <div className="text-gray-500 text-[11px]">
                        {b.fullName} · {b.city}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-800 text-[10px] font-medium">
                        {b.status}
                      </span>
                      <div className="text-gray-400 text-[10px] mt-0.5">{b.budgetRange}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Sell */}
            <div className="border border-gray-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-bold text-sm text-gray-950">Latest Equipment Submissions</h3>
                <button
                  onClick={() => setActiveTab("sell")}
                  className="text-xs text-gray-500 hover:text-black flex items-center gap-1"
                >
                  <span>View Table</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {sellList.slice(0, 4).map((s) => (
                  <div
                    key={s.id}
                    onClick={() => openSellModal(s)}
                    className="py-2.5 flex items-center justify-between cursor-pointer hover:bg-gray-50 px-1"
                  >
                    <div>
                      <div className="font-semibold text-gray-900">{s.model}</div>
                      <div className="text-gray-500 text-[11px]">
                        {s.fullName} · {s.conditionTier.toUpperCase()}
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="px-2 py-0.5 bg-gray-100 text-gray-800 text-[10px] font-medium">
                        {s.status}
                      </span>
                      <div className="text-gray-400 text-[10px] mt-0.5">{s.expectedPrice}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Customer Inquiries */}
            <div className="border border-gray-200 bg-white p-5 space-y-4">
              <div className="flex items-center justify-between border-b border-gray-100 pb-2">
                <h3 className="font-bold text-sm text-gray-950">Latest Customer Inquiries</h3>
                <button
                  onClick={() => setActiveTab("messages")}
                  className="text-xs text-gray-500 hover:text-black flex items-center gap-1"
                >
                  <span>View All</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
              <div className="divide-y divide-gray-100 text-xs">
                {contactList.length === 0 ? (
                  <div className="py-6 text-center text-gray-400 text-xs">
                    No customer inquiries received yet.
                  </div>
                ) : (
                  contactList.slice(0, 4).map((c) => (
                    <div
                      key={c.id}
                      onClick={() => setSelectedContact(c)}
                      className="py-2.5 flex items-center justify-between cursor-pointer hover:bg-gray-50 px-1"
                    >
                      <div className="min-w-0 pr-2">
                        <div className="font-semibold text-gray-900 truncate">{c.name}</div>
                        <div className="text-gray-500 text-[11px] truncate">
                          {c.subject || c.message}
                        </div>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-medium">
                          {c.status}
                        </span>
                        <div className="text-gray-400 text-[10px] mt-0.5 font-mono">
                          {c.referenceNumber}
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        )}

        {/* BUY DESK TAB */}
        {activeTab === "buy" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 border border-gray-200 bg-white">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search reference, model, client or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-gray-200 pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-2 text-xs">
                <span className="text-gray-500 font-medium">Status:</span>
                <select
                  value={buyStatusFilter}
                  onChange={(e) => setBuyStatusFilter(e.target.value)}
                  className="border border-gray-300 px-2.5 py-1.5 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  {BUY_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border border-gray-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-[11px]">
                  <tr>
                    <th className="p-3 font-semibold">Ref #</th>
                    <th className="p-3 font-semibold">Category</th>
                    <th className="p-3 font-semibold">Equipment Model</th>
                    <th className="p-3 font-semibold">Condition</th>
                    <th className="p-3 font-semibold">Budget</th>
                    <th className="p-3 font-semibold">Client / City</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredBuyList.length === 0 ? (
                    <tr>
                      <td colSpan={8} className="p-6 text-center text-gray-500">
                        No buy enquiries match your filter.
                      </td>
                    </tr>
                  ) : (
                    filteredBuyList.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => openBuyModal(item)}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="p-3 font-mono font-medium text-gray-900">
                          {item.referenceNumber}
                        </td>
                        <td className="p-3 capitalize text-gray-600">{item.category}</td>
                        <td className="p-3 font-medium text-gray-900">{item.model}</td>
                        <td className="p-3 uppercase text-[11px] text-gray-600">
                          {item.conditionPreference}
                        </td>
                        <td className="p-3 font-medium text-gray-700">{item.budgetRange}</td>
                        <td className="p-3 text-gray-600">
                          {item.fullName} · {item.city}
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-800 text-[10px] font-medium">
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openBuyModal(item);
                            }}
                            className="px-2.5 py-1 border border-gray-300 text-[11px] uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                          >
                            Manage
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SELL DESK TAB */}
        {activeTab === "sell" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 border border-gray-200 bg-white">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search reference, model, seller or city..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-gray-200 pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
              <div className="flex items-center gap-3 text-xs">
                <span className="text-gray-500 font-medium">Tier:</span>
                <select
                  value={sellTierFilter}
                  onChange={(e) => setSellTierFilter(e.target.value)}
                  className="border border-gray-300 px-2.5 py-1.5 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Tiers</option>
                  <option value="sealed-pack">Sealed Pack</option>
                  <option value="open-box">Open Box</option>
                  <option value="pre-owned">Pre-Owned</option>
                </select>

                <span className="text-gray-500 font-medium">Status:</span>
                <select
                  value={sellStatusFilter}
                  onChange={(e) => setSellStatusFilter(e.target.value)}
                  className="border border-gray-300 px-2.5 py-1.5 text-xs text-gray-900 focus:outline-none"
                >
                  <option value="ALL">All Statuses</option>
                  {SELL_STATUS_OPTIONS.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="border border-gray-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-[11px]">
                  <tr>
                    <th className="p-3 font-semibold">Ref #</th>
                    <th className="p-3 font-semibold">Condition Tier</th>
                    <th className="p-3 font-semibold">Equipment Model</th>
                    <th className="p-3 font-semibold">Asking Price</th>
                    <th className="p-3 font-semibold">Seller / Location</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredSellList.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-6 text-center text-gray-500">
                        No equipment submissions match your filter.
                      </td>
                    </tr>
                  ) : (
                    filteredSellList.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => openSellModal(item)}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="p-3 font-mono font-medium text-gray-900">
                          {item.referenceNumber}
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-800 text-[10px] uppercase font-bold">
                            {item.conditionTier}
                          </span>
                        </td>
                        <td className="p-3 font-medium text-gray-900">{item.model}</td>
                        <td className="p-3 font-bold text-gray-900">{item.expectedPrice}</td>
                        <td className="p-3 text-gray-600">
                          {item.fullName} · {item.city}
                        </td>
                        <td className="p-3">
                          <span className="px-2 py-0.5 bg-gray-100 text-gray-800 text-[10px] font-medium">
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-right">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              openSellModal(item);
                            }}
                            className="px-2.5 py-1 border border-gray-300 text-[11px] uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
        {/* MESSAGES / INQUIRIES TAB */}
        {activeTab === "messages" && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 p-3.5 border border-gray-200 bg-white">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search docket ref, customer name, email, phone, or message contents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full border border-gray-200 pl-9 pr-3 py-1.5 text-xs text-gray-900 focus:border-black focus:outline-none"
                />
              </div>
              <div className="text-xs text-gray-500">
                Total Inquiries: <strong className="text-gray-900">{filteredContactList.length}</strong>
              </div>
            </div>

            <div className="border border-gray-200 bg-white overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-gray-50 border-b border-gray-200 text-gray-600 uppercase text-[11px]">
                  <tr>
                    <th className="p-3 font-semibold">Ref #</th>
                    <th className="p-3 font-semibold">Date</th>
                    <th className="p-3 font-semibold">Customer</th>
                    <th className="p-3 font-semibold">Contact Info</th>
                    <th className="p-3 font-semibold">Subject / Message</th>
                    <th className="p-3 font-semibold">Status</th>
                    <th className="p-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {filteredContactList.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-6 text-center text-gray-500">
                        No customer inquiries match your search.
                      </td>
                    </tr>
                  ) : (
                    filteredContactList.map((item) => (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedContact(item)}
                        className="hover:bg-gray-50 cursor-pointer"
                      >
                        <td className="p-3 font-mono font-medium text-gray-900 whitespace-nowrap">
                          {item.referenceNumber}
                        </td>
                        <td className="p-3 text-gray-500 whitespace-nowrap">
                          {new Date(item.createdAt).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                            year: "numeric",
                          })}
                        </td>
                        <td className="p-3 font-medium text-gray-900 whitespace-nowrap">
                          {item.name}
                        </td>
                        <td className="p-3 text-gray-600">
                          <div className="flex flex-col gap-0.5">
                            <a
                              href={`tel:${item.phone}`}
                              onClick={(e) => e.stopPropagation()}
                              className="text-black hover:underline flex items-center gap-1 font-mono text-[11px]"
                            >
                              <Phone className="w-3 h-3 text-gray-400" />
                              {item.phone}
                            </a>
                            {item.email && (
                              <a
                                href={`mailto:${item.email}`}
                                onClick={(e) => e.stopPropagation()}
                                className="text-gray-500 hover:text-black flex items-center gap-1 text-[11px]"
                              >
                                <Mail className="w-3 h-3 text-gray-400" />
                                {item.email}
                              </a>
                            )}
                          </div>
                        </td>
                        <td className="p-3 max-w-xs">
                          {item.subject && (
                            <div className="font-semibold text-gray-900 truncate">
                              {item.subject}
                            </div>
                          )}
                          <div className="text-gray-600 truncate">{item.message}</div>
                        </td>
                        <td className="p-3 whitespace-nowrap">
                          <span className="px-2 py-0.5 bg-blue-50 text-blue-700 border border-blue-200 text-[10px] font-medium">
                            {item.status}
                          </span>
                        </td>
                        <td className="p-3 text-right whitespace-nowrap">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedContact(item);
                            }}
                            className="px-2.5 py-1 border border-gray-300 text-[11px] uppercase tracking-wider hover:bg-black hover:text-white transition-colors"
                          >
                            Read
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>

      {/* BUY MODAL */}
      {selectedBuy && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <span className="text-xs text-gray-400 font-mono">Buy Enquiry</span>
                <h3 className="text-lg font-bold text-gray-950">{selectedBuy.referenceNumber}</h3>
              </div>
              <button onClick={() => setSelectedBuy(null)} className="text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Client Name</span>
                <span className="font-semibold text-gray-900">{selectedBuy.fullName}</span>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Phone</span>
                <a href={`tel:${selectedBuy.mobile}`} className="font-semibold text-black underline">
                  {selectedBuy.mobile}
                </a>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Model Requirement</span>
                <span className="font-semibold text-gray-900">{selectedBuy.model}</span>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Budget Bracket</span>
                <span className="font-semibold text-gray-900">{selectedBuy.budgetRange}</span>
              </div>
            </div>

            {selectedBuy.additionalRequirements && (
              <div className="text-xs bg-gray-50 p-3 border border-gray-200">
                <span className="text-gray-500 font-medium block mb-1">Client Notes:</span>
                <p className="text-gray-800">{selectedBuy.additionalRequirements}</p>
              </div>
            )}

            <div className="space-y-3 pt-3 border-t border-gray-200 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-gray-700">Status</label>
                  <select
                    value={buyStatus}
                    onChange={(e) => setBuyStatus(e.target.value as BuyStatus)}
                    className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none"
                  >
                    {BUY_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-gray-700">Quotation (₹)</label>
                  <input
                    type="text"
                    value={buyQuote}
                    onChange={(e) => setBuyQuote(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-gray-700">Internal Notes</label>
                <textarea
                  rows={2}
                  value={buyNotes}
                  onChange={(e) => setBuyNotes(e.target.value)}
                  className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelectedBuy(null)}
                  className="px-3 py-1.5 border border-gray-300 text-xs uppercase"
                >
                  Close
                </button>
                <button
                  onClick={saveBuyUpdates}
                  disabled={buyUpdating}
                  className="px-4 py-1.5 bg-black text-white text-xs uppercase font-semibold hover:bg-gray-800"
                >
                  {buyUpdating ? "Saving..." : "Save"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SELL MODAL */}
      {selectedSell && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <span className="text-xs text-gray-400 font-mono uppercase">
                  {selectedSell.conditionTier}
                </span>
                <h3 className="text-lg font-bold text-gray-950">
                  {selectedSell.referenceNumber} · {selectedSell.model}
                </h3>
              </div>
              <button onClick={() => setSelectedSell(null)} className="text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div className="p-2.5 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Seller</span>
                <span className="font-semibold text-gray-900">{selectedSell.fullName}</span>
              </div>
              <div className="p-2.5 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Phone</span>
                <a href={`tel:${selectedSell.mobile}`} className="font-semibold text-black underline">
                  {selectedSell.mobile}
                </a>
              </div>
              <div className="p-2.5 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Location</span>
                <span className="font-semibold text-gray-900">{selectedSell.city}</span>
              </div>
              <div className="p-2.5 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Asking Price</span>
                <span className="font-bold text-gray-950">{selectedSell.expectedPrice}</span>
              </div>
            </div>

            <div className="text-xs space-y-1.5 p-3 bg-gray-50 border border-gray-200">
              <div><strong>Invoice:</strong> {selectedSell.invoiceStatus || "N/A"}</div>
              <div><strong>Warranty:</strong> {selectedSell.warrantyStatus || "N/A"}</div>
              {selectedSell.usageDescription && (
                <div><strong>Usage:</strong> {selectedSell.usageDescription}</div>
              )}
              {selectedSell.accessoriesIncluded && (
                <div><strong>Accessories:</strong> {selectedSell.accessoriesIncluded}</div>
              )}
              {selectedSell.droneFlightHours && (
                <div><strong>Drone Flight Hours:</strong> {selectedSell.droneFlightHours}</div>
              )}
            </div>

            {selectedSell.mediaUrls && selectedSell.mediaUrls.length > 0 && (
              <div className="space-y-1.5 text-xs">
                <span className="font-semibold text-gray-700">Uploaded Photos:</span>
                <div className="grid grid-cols-3 gap-2">
                  {selectedSell.mediaUrls.map((url, i) => (
                    <div key={i} className="h-20 border border-gray-200 bg-gray-100 overflow-hidden">
                      <img src={url} alt={`Upload ${i}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="space-y-3 pt-3 border-t border-gray-200 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="font-medium text-gray-700">Status</label>
                  <select
                    value={sellStatus}
                    onChange={(e) => setSellStatus(e.target.value as SellStatus)}
                    className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none"
                  >
                    {SELL_STATUS_OPTIONS.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="font-medium text-gray-700">Purchase Offer (₹)</label>
                  <input
                    type="text"
                    value={sellOffer}
                    onChange={(e) => setSellOffer(e.target.value)}
                    className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="font-medium text-gray-700">Inspection Benchmark Results</label>
                <textarea
                  rows={2}
                  value={sellInspection}
                  onChange={(e) => setSellInspection(e.target.value)}
                  className="w-full border border-gray-300 p-2 text-xs text-gray-900 focus:outline-none resize-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  onClick={() => setSelectedSell(null)}
                  className="px-3 py-1.5 border border-gray-300 text-xs uppercase"
                >
                  Close
                </button>
                <button
                  onClick={saveSellUpdates}
                  disabled={sellUpdating}
                  className="px-4 py-1.5 bg-black text-white text-xs uppercase font-semibold hover:bg-gray-800"
                >
                  {sellUpdating ? "Saving..." : "Save Valuation"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* CONTACT MESSAGE MODAL */}
      {selectedContact && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-white border border-gray-200 w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-gray-200 pb-3">
              <div>
                <span className="text-xs text-gray-400 font-mono">Inquiry Docket</span>
                <h3 className="text-lg font-bold text-gray-950">{selectedContact.referenceNumber}</h3>
              </div>
              <button
                onClick={() => setSelectedContact(null)}
                className="text-gray-400 hover:text-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Customer Name</span>
                <span className="font-semibold text-gray-900">{selectedContact.name}</span>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Date Received</span>
                <span className="font-semibold text-gray-900">
                  {new Date(selectedContact.createdAt).toLocaleString("en-IN")}
                </span>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Direct Phone</span>
                <a
                  href={`tel:${selectedContact.phone}`}
                  className="font-semibold text-black underline flex items-center gap-1.5 mt-0.5"
                >
                  <Phone className="w-3.5 h-3.5 text-gray-500" />
                  {selectedContact.phone}
                </a>
              </div>
              <div className="p-3 bg-gray-50 border border-gray-200">
                <span className="text-gray-500 block">Direct Email</span>
                {selectedContact.email ? (
                  <a
                    href={`mailto:${selectedContact.email}`}
                    className="font-semibold text-black underline flex items-center gap-1.5 mt-0.5 truncate"
                  >
                    <Mail className="w-3.5 h-3.5 text-gray-500" />
                    {selectedContact.email}
                  </a>
                ) : (
                  <span className="text-gray-400 mt-0.5 block">Not provided</span>
                )}
              </div>
            </div>

            {selectedContact.subject && (
              <div className="text-xs bg-gray-50 p-3 border border-gray-200">
                <span className="text-gray-500 font-medium block mb-1">Subject:</span>
                <p className="font-semibold text-gray-950">{selectedContact.subject}</p>
              </div>
            )}

            <div className="text-xs bg-gray-50 p-3 border border-gray-200 space-y-1">
              <span className="text-gray-500 font-medium block">Message Body:</span>
              <p className="text-gray-900 whitespace-pre-wrap leading-relaxed">
                {selectedContact.message}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-200">
              <div className="flex gap-2">
                <a
                  href={`tel:${selectedContact.phone}`}
                  className="px-3 py-1.5 bg-black text-white text-xs uppercase font-semibold flex items-center gap-1.5 hover:bg-gray-800"
                >
                  <Phone className="w-3 h-3" />
                  Call Customer
                </a>
                {selectedContact.email && (
                  <a
                    href={`mailto:${selectedContact.email}?subject=RE: Darkzone Inquiry ${selectedContact.referenceNumber}`}
                    className="px-3 py-1.5 border border-gray-300 text-xs uppercase font-semibold flex items-center gap-1.5 hover:bg-gray-100"
                  >
                    <Mail className="w-3 h-3" />
                    Reply by Email
                  </a>
                )}
              </div>
              <button
                onClick={() => setSelectedContact(null)}
                className="px-3 py-1.5 border border-gray-300 text-xs uppercase"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
