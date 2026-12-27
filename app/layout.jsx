// app/layout.jsx
import "unbadge";
import "./globals.css";
import { Suspense } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import RemoveBadge from "./components/RemoveBadge";

export const metadata = {
  title:
    "IN-SITU TENDER TRADE — India's Dedicated In-Situ Machining Tender Portal",
  description: "Verified, active in-situ machining tenders across India.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className="bg-slate-50 text-slate-900 antialiased"
      >
        <Suspense fallback={<div className="h-16 bg-[#0A1E3C]" />}>
          <Header />
        </Suspense>
        <main className="min-h-[calc(100vh-200px)]">{children}</main>
        <RemoveBadge />
        <Footer />
      </body>
    </html>
  );
}
