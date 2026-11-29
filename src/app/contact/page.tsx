"use client";

import { useState } from "react";
import { Mail, Phone, MapPin, Building2, CheckCircle2, AlertCircle } from "lucide-react";
import { submitContactAction } from "@/app/actions/enquiries";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [referenceNumber, setReferenceNumber] = useState("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name || !formData.phone || !formData.message || !formData.subject) {
      setErrorMsg("Please complete all required fields.");
      return;
    }

    setSubmitting(true);

    try {
      const res = await submitContactAction(formData);
      if (res.success && res.referenceNumber) {
        setReferenceNumber(res.referenceNumber);
        setSubmitted(true);
      } else {
        setErrorMsg(res.error || "Failed to deliver message. Please try again.");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-gray-900 min-h-screen">
      {/* Header */}
      <section className="border-b border-gray-200 py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-semibold uppercase tracking-widest text-gray-500">
            Contact
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-950 tracking-tight">
            Corporate Enquiries
          </h1>
          <p className="text-base text-gray-600 max-w-2xl leading-relaxed">
            Contact our equipment trading desk for corporate partnerships, fleet procurement, or
            general inquiries.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Left: Contact Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <h2 className="text-xl font-bold text-gray-950">Trading Desk Information</h2>
                <p className="text-xs text-gray-500 mt-1">Official trading desk and operations hub:</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="p-5 border border-gray-200 bg-gray-50 flex items-start gap-3.5">
                  <Mail className="w-5 h-5 text-gray-800 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Official Corporate Email
                    </div>
                    <a
                      href="mailto:darkzone.techn@gmail.com"
                      className="text-sm font-bold text-gray-950 mt-0.5 block hover:underline"
                    >
                      darkzone.techn@gmail.com
                    </a>
                    <div className="text-xs text-gray-500 mt-0.5">
                      Direct equipment procurement & commercial desk
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 bg-gray-50 flex items-start gap-3.5">
                  <Building2 className="w-5 h-5 text-gray-800 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Corporate Office & Operations Hub
                    </div>
                    <div className="text-sm font-bold text-gray-950 mt-0.5">
                      DARKZONE TECHNOLOGIES LTD.
                    </div>
                    <div className="text-xs text-gray-600 mt-1 leading-relaxed">
                      9th Floor, Westgate Business Bay, S.G. Highway, Makarba, Ahmedabad, Gujarat 380051
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 bg-gray-50 flex items-start gap-3.5">
                  <MapPin className="w-5 h-5 text-gray-800 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Operational Reach
                    </div>
                    <div className="text-sm font-bold text-gray-950 mt-0.5">
                      Direct Commercial Desks
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      Operating all over Maharashtra, Delhi, and Gujarat.
                    </div>
                  </div>
                </div>

                <div className="p-5 border border-gray-200 bg-gray-50 flex items-start gap-3.5">
                  <Phone className="w-5 h-5 text-gray-800 shrink-0 mt-0.5" />
                  <div>
                    <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Trading Desk Hours
                    </div>
                    <div className="text-sm font-bold text-gray-950 mt-0.5">
                      Corporate Trading Operations
                    </div>
                    <div className="text-xs text-gray-600 mt-1">
                      Monday to Saturday, 10:00 AM – 7:00 PM IST
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Message Form */}
            <div className="lg:col-span-7 border border-gray-200 p-6 sm:p-10 bg-white">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <CheckCircle2 className="w-12 h-12 text-black mx-auto" />
                  <h3 className="text-xl font-bold text-gray-950">Inquiry Delivered</h3>
                  {referenceNumber && (
                    <div className="p-3 bg-gray-50 border border-gray-200 font-mono text-sm max-w-sm mx-auto">
                      <span className="text-gray-500">Inquiry Docket: </span>
                      <strong className="text-gray-950">{referenceNumber}</strong>
                    </div>
                  )}
                  <p className="text-sm text-gray-600 max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-gray-900">{formData.name}</strong>. Your communication has been registered directly with our corporate trading desk. A representative will contact you at <strong className="text-gray-900">{formData.phone}</strong>.
                  </p>
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });
                      setReferenceNumber("");
                    }}
                    className="mt-4 px-5 py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 transition-colors"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  name="contact"
                  method="POST"
                  data-netlify="true"
                  className="space-y-5"
                >
                  <input type="hidden" name="form-name" value="contact" />

                  {errorMsg && (
                    <div className="p-3 border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-lg font-bold text-gray-950">Send a Direct Message</h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      For specific equipment buying or selling, please use the{" "}
                      <a href="/buy" className="text-black underline font-medium">
                        Buy Form
                      </a>{" "}
                      or{" "}
                      <a href="/sell" className="text-black underline font-medium">
                        Sell Form
                      </a>
                      .
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Full Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Mobile Number *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Email Address</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-medium text-gray-700">Subject *</label>
                      <input
                        type="text"
                        required
                        value={formData.subject}
                        onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                        className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-medium text-gray-700">Message *</label>
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full border border-gray-300 p-3 text-sm text-gray-900 focus:border-black focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 disabled:opacity-50 transition-colors"
                  >
                    {submitting ? "Delivering..." : "Submit Message"}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
