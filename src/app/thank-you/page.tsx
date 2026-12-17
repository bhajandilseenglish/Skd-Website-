import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CheckCircle2, ArrowLeft, Phone, Clock } from "lucide-react";
import { siteConfig } from "@/data/siteData";

export const metadata: Metadata = {
  title: "Thank You | SKD Group of Institutions",
  description:
    "Thank you for your enquiry with SKD Group of Institutions. Our academic counsellor will contact you within 2 business hours.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function ThankYouPage() {
  return (
    <section className="min-h-[75vh] bg-[#F6F4EF] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
      <div className="max-w-xl w-full bg-white rounded-3xl border border-[#172238]/10 shadow-[0_24px_64px_rgba(23,34,56,0.08)] p-8 sm:p-12 text-center space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
          <CheckCircle2 className="w-8 h-8" />
        </div>

        <div className="space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#3659D9]/8 text-[#3659D9] text-xs font-bold uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            Enquiry Confirmed
          </span>

          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#172238] tracking-tight leading-snug">
            Thank you! Our counsellor will contact you within 2 business hours.
          </h1>

          <p className="text-sm text-[#767C88] leading-relaxed">
            We have received your details and assigned an academic advisor at our Godrej Eternia, Chandigarh campus to assist you with course guidance, fee structure, and batch schedules.
          </p>
        </div>

        <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#172238] hover:bg-[#3659D9] text-white font-semibold text-sm rounded-xl transition-all duration-200 shadow-sm hover:shadow-[0_6px_24px_rgba(54,89,217,0.3)]"
          >
            <ArrowLeft className="w-4 h-4" />
            Go to Home Page
          </Link>

          <a
            href={`tel:${siteConfig.contact.primaryPhoneRaw}`}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#F6F4EF] hover:bg-[#EAE5DC] text-[#172238] font-semibold text-sm rounded-xl border border-[#172238]/10 transition-colors"
          >
            <Phone className="w-4 h-4 text-[#3659D9]" />
            {siteConfig.contact.primaryPhone}
          </a>
        </div>
      </div>
    </section>
  );
}
