"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import BrandLogo from "@/components/BrandLogo";
import { adminLoginAction } from "@/app/actions/admin";
import { Lock, AlertCircle } from "lucide-react";

export default function AdminLoginPage() {
  const router = useRouter();
  const [username, setUsername] = useState("ADMIN");
  const [password, setPassword] = useState("OLXDRONEBUYER");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setSubmitting(true);

    const formData = new FormData();
    formData.append("username", username);
    formData.append("password", password);

    try {
      const res = await adminLoginAction(formData);
      if (res.success) {
        router.push("/admin");
        router.refresh();
      } else {
        setErrorMsg(res.error || "Authentication failed.");
      }
    } catch (err: any) {
      setErrorMsg(err?.message || "An unexpected error occurred.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 flex flex-col justify-center items-center px-4 py-12">
      <div className="w-full max-w-sm space-y-6">
        <div className="text-center space-y-2">
          <BrandLogo className="mx-auto" />
          <div className="text-xs font-semibold uppercase tracking-wider text-gray-500 pt-2 flex items-center justify-center gap-1.5">
            <Lock className="w-3.5 h-3.5" />
            <span>Staff Operations Portal</span>
          </div>
        </div>

        <div className="bg-white border border-gray-200 p-6 sm:p-8 space-y-5 shadow-sm">
          <div>
            <h1 className="text-lg font-bold text-gray-950">Administrative Login</h1>
            <p className="text-xs text-gray-500 mt-0.5">Restricted to authorized personnel.</p>
          </div>

          {errorMsg && (
            <div className="p-3 border border-red-200 bg-red-50 text-red-800 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">Username</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="ADMIN"
                className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-700">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="OLXDRONEBUYER"
                className="w-full border border-gray-300 px-3 py-2 text-sm text-gray-900 focus:border-black focus:outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-2.5 bg-black text-white text-xs font-semibold uppercase tracking-wider hover:bg-gray-800 disabled:opacity-50 transition-colors"
            >
              {submitting ? "Signing in..." : "Sign In to Admin Panel"}
            </button>
          </form>

          <div className="pt-4 border-t border-gray-100 text-xs text-gray-500 space-y-1 bg-gray-50 p-3">
            <div className="font-semibold text-gray-700">Administrative Credentials:</div>
            <div className="font-mono text-gray-900">Username: <strong>ADMIN</strong></div>
            <div className="font-mono text-gray-900">Password: <strong>OLXDRONEBUYER</strong></div>
          </div>
        </div>
      </div>
    </div>
  );
}
