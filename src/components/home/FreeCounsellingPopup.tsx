"use client";

import React, { useState, useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import { X, Sparkles, Send, Loader2, AlertCircle } from "lucide-react";
import { coursesData } from "@/data/courses";

const STORAGE_KEY = "skd_counselling_popup_dismissed";

export default function FreeCounsellingPopup() {
  const router = useRouter();
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    mobile: "",
    email: "",
    course: coursesData[0]?.title || "ACCA Coaching in Chandigarh",
    city: "Chandigarh",
    mode: "Classroom (Chandigarh)" as
      | "Classroom (Chandigarh)"
      | "Live Interactive Online"
      | "Flexible Hybrid",
    consent: true,
  });

  useEffect(() => {
    if (pathname === "/thank-you") return;
    try {
      if (localStorage.getItem(STORAGE_KEY) === "true") {
        return;
      }
    } catch {
      // Ignore storage errors in restricted contexts
    }

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, 5000);

    return () => clearTimeout(timer);
  }, [pathname]);

  const dismissPopup = () => {
    try {
      localStorage.setItem(STORAGE_KEY, "true");
    } catch {
      // Ignore storage errors
    }
    setIsOpen(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.name.trim()) {
      setErrorMsg("Please enter your full name.");
      return;
    }

    const cleanPhone = formData.mobile.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      setErrorMsg("Please enter a valid 10-digit mobile number.");
      return;
    }

    if (!formData.email.trim() || !formData.email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }

    if (!formData.city.trim()) {
      setErrorMsg("Please enter your city.");
      return;
    }

    if (!formData.consent) {
      setErrorMsg("Please agree to the consent checkbox to proceed.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          mobile: cleanPhone,
          email: formData.email.trim(),
          city: formData.city.trim(),
          course: formData.course,
          mode: formData.mode,
          source: "Homepage Free Counselling Popup",
        }),
      });

      const data = await res.json();
      if (res.ok && data.success) {
        try {
          localStorage.setItem(STORAGE_KEY, "true");
        } catch {
          // Ignore storage errors
        }
        setIsOpen(false);
        router.push("/thank-you");
      } else {
        setErrorMsg(data.error || "Unable to submit. Please try again.");
      }
    } catch {
      setErrorMsg("Network error. Please call +91 80548 11313 directly.");
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen || pathname === "/thank-you") {
    return null;
  }

  return (
    <div
      role="dialog"
      aria-label="Book Free Counselling"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[375px] max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-[#172238]/15 shadow-[0_24px_60px_rgba(16,31,61,0.28)] animate-fade-up"
    >
      {/* Header */}
      <div className="bg-[#172238] text-white px-5 py-3.5 rounded-t-2xl flex items-center justify-between gap-3">
        <div>
          <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#D8C6AA]">
            <Sparkles className="w-3 h-3" />
            1-on-1 Career Guidance
          </span>
          <h3 className="text-base font-bold text-white leading-tight">
            Book Free Counselling
          </h3>
        </div>
        <button
          type="button"
          onClick={dismissPopup}
          aria-label="Close counselling popup"
          className="p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="p-4 sm:p-5 space-y-3">
        {errorMsg && (
          <div className="flex items-start gap-2 p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        <div>
          <input
            type="text"
            placeholder="Full Name *"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] placeholder:text-[#767C88] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <input
            type="tel"
            placeholder="Mobile Number *"
            value={formData.mobile}
            onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] placeholder:text-[#767C88] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          />
          <input
            type="text"
            placeholder="City *"
            value={formData.city}
            onChange={(e) => setFormData({ ...formData, city: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] placeholder:text-[#767C88] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          />
        </div>

        <div>
          <input
            type="email"
            placeholder="Email Address *"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] placeholder:text-[#767C88] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <select
            aria-label="Select Course"
            value={formData.course}
            onChange={(e) => setFormData({ ...formData, course: e.target.value })}
            className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          >
            {coursesData.map((c) => (
              <option key={c.slug} value={c.title}>
                {c.shortTitle}
              </option>
            ))}
          </select>

          <select
            aria-label="Select Learning Mode"
            value={formData.mode}
            onChange={(e) =>
              setFormData({
                ...formData,
                mode: e.target.value as
                  | "Classroom (Chandigarh)"
                  | "Live Interactive Online"
                  | "Flexible Hybrid",
              })
            }
            className="w-full px-3 py-2.5 text-xs rounded-xl border border-[#172238]/15 bg-[#F6F4EF]/50 text-[#172238] focus:outline-none focus:border-[#3659D9] focus:bg-white transition-colors"
          >
            <option value="Classroom (Chandigarh)">Classroom (Chandigarh)</option>
            <option value="Live Interactive Online">Live Interactive Online</option>
            <option value="Flexible Hybrid">Flexible Hybrid</option>
          </select>
        </div>

        <label className="flex items-start gap-2 text-[11px] text-[#767C88] cursor-pointer select-none pt-0.5">
          <input
            type="checkbox"
            checked={formData.consent}
            onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            required
            className="mt-0.5 w-3.5 h-3.5 rounded border-[#172238]/30 text-[#3659D9] focus:ring-[#3659D9]"
          />
          <span>
            I agree to receive academic counselling calls, WhatsApp updates, and course details from SKD Group.
          </span>
        </label>

        <button
          type="submit"
          disabled={loading}
          className="w-full py-3 bg-[#3659D9] hover:bg-[#172238] disabled:opacity-60 text-white font-semibold text-xs sm:text-sm rounded-xl transition-colors flex items-center justify-center gap-2 shadow-sm"
        >
          {loading ? (
            <>
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Submitting...</span>
            </>
          ) : (
            <>
              <span>Request Free Counselling</span>
              <Send className="w-3.5 h-3.5" />
            </>
          )}
        </button>
      </form>
    </div>
  );
}
