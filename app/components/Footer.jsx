"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    const timer = setTimeout(() => {
      setYear(String(new Date().getFullYear()));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="bg-[#0A1E3C] text-slate-400 border-t border-blue-900/40 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row justify-between gap-8">
          <div className="max-w-md">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-md border border-sky-400/80 bg-sky-500/10 flex items-center justify-center font-bold text-sky-400 text-sm">
                N
              </div>
              <div>
                <p className="font-extrabold text-white tracking-wide text-sm">
                  IN-SITU TENDER TRADE
                </p>
                <p className="text-[10px] text-sky-300/80 uppercase tracking-[0.16em]">
                  In-Situ Machining Tenders
                </p>
              </div>
            </div>
            <p className="text-xs mt-3 leading-relaxed">
              India&apos;s dedicated tender portal exclusively for in-situ
              machining. Verified opportunities, documents and deadlines for
              contractors and agencies.
            </p>
          </div>

          <nav className="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <Link href="/about" className="hover:text-white transition">
              About Us
            </Link>
            <Link href="/contact" className="hover:text-white transition">
              Contact
            </Link>
            <Link
              href="/expired-tenders"
              className="hover:text-white transition"
            >
              Expired Tenders
            </Link>
            <Link
              href="/privacy-policy"
              className="hover:text-white transition"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms-conditions"
              className="hover:text-white transition"
            >
              Terms &amp; Conditions
            </Link>
          </nav>
        </div>

        <div className="mt-8 rounded-lg border border-blue-900/40 bg-[#112240]/60 p-4 text-[11px] leading-relaxed text-slate-500">
          <strong className="text-slate-300">Disclaimer:</strong> IN-SITU TENDER
          TRADE is an independent information platform and is not affiliated
          with GeM or any government procurement authority. Tender details are
          provided for reference only — always verify bid numbers, dates, EMD
          and eligibility on the respective official procurement portals before
          participating.
        </div>

        <div className="mt-6 pt-5 border-t border-blue-900/40 text-xs text-slate-500 flex flex-col sm:flex-row justify-between gap-2">
          <span>&copy; {year} IN-SITU TENDER TRADE. All rights reserved.</span>
          <span>Made in India · B2B Tender Intelligence</span>
        </div>
      </div>
    </footer>
  );
}
