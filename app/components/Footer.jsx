"use client";

import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../_lib/config";

export default function Footer() {
  const [year, setYear] = useState("2026");

  useEffect(() => {
    const timer = setTimeout(() => {
      setYear(String(new Date().getFullYear()));
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <footer className="bg-slate-950 text-slate-400 py-10 px-6 text-center border-t border-slate-800 mt-12">
      <div className="max-w-7xl mx-auto text-xs space-y-2">
        <p className="font-semibold text-white tracking-wide">
          {SITE_CONFIG.name}
        </p>
        <p>
          India&apos;s Dedicated Tender Portal Exclusively for In-Situ
          Machining.
        </p>
        <p className="text-slate-500">
          Contact: {SITE_CONFIG.email} · WhatsApp: {SITE_CONFIG.whatsappDisplay}
        </p>
        <p className="text-slate-600 pt-2">
          &copy; {year} {SITE_CONFIG.name}. All rights reserved. Independent B2B
          information platform.
        </p>
      </div>
    </footer>
  );
}
