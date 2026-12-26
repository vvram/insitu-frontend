// app/subscribe/page.jsx

"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { WP_BASE } from "../_lib/api";
import { SITE_CONFIG } from "../_lib/config";

export default function SubscribePage() {
  const dialogRef = useRef(null);
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const [createdUsername, setCreatedUsername] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const submittedUsername = form.username.trim();

    try {
      const res = await fetch(`${WP_BASE}/insitu/v1/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: submittedUsername,
          email: form.email.trim(),
          password: form.password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.message || "Could not create account");
        setLoading(false);
        return;
      }

      // Success: save username for popup, then clear form
      setCreatedUsername(submittedUsername);
      setForm({ username: "", email: "", password: "" });
      setLoading(false);

      setTimeout(() => dialogRef.current?.showModal(), 100);
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  const whatsappContactUrl = `https://wa.me/${
    SITE_CONFIG.whatsappNumber
  }?text=${encodeURIComponent(
    `Hi, I have registered for the Pro subscription. My username is: ${
      createdUsername || ""
    }`,
  )}`;

  return (
    <div>
      <section className="bg-[#0A1E3C] text-white py-16 px-6 border-b border-blue-900/40 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-sky-300 bg-sky-500/10 border border-sky-500/30 px-4 py-1.5 rounded-full mb-4">
            Pro Membership
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            Join the In-Situ Tender Pro Network
          </h1>
          <p className="text-slate-400 mt-3 text-sm md:text-base max-w-2xl mx-auto">
            Direct access to verified tender documents, bid values, eligibility
            guidance, and deadline alerts.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12 grid lg:grid-cols-[1fr_420px] gap-8 items-start">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-xl font-extrabold text-slate-900">
            Pro Plan — {SITE_CONFIG.priceDisplay} {SITE_CONFIG.pricePeriod}
          </h2>
          <p className="text-sm text-slate-500 mt-1 mb-6">
            Manual UPI verification with Admin approval.
          </p>

          <ul className="space-y-3 text-sm text-slate-700">
            <li>✓ Unlimited access to active in-situ machining tenders</li>
            <li>✓ Download all attached tender PDF documents</li>
            <li>✓ Exact bid values, EMD, site visit &amp; document fee</li>
            <li>✓ Quick summaries &amp; eligibility checklist</li>
            <li>✓ WhatsApp share &amp; direct contractor support</li>
          </ul>

          <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
              Payment Details (UPI)
            </p>
            <p className="text-lg font-bold text-amber-600 mt-1">
              UPI ID: {SITE_CONFIG.upiId}
            </p>
            <p className="text-sm text-slate-600 mt-1">
              WhatsApp: <strong>{SITE_CONFIG.whatsappDisplay}</strong>
            </p>
            <p className="text-xs text-slate-500 mt-2">
              After creating your account, pay via UPI and send your username on
              WhatsApp for approval.
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8">
          <h2 className="text-lg font-bold text-slate-900 mb-4">
            Create Your Account
          </h2>

          {error && (
            <div className="mb-4 text-sm bg-red-50 border border-red-200 text-red-700 rounded-lg p-3">
              {error}
              {error.toLowerCase().includes("already") && (
                <div className="mt-2 text-xs text-red-600">
                  Already registered?{" "}
                  <Link href="/login" className="font-semibold underline">
                    Sign in here
                  </Link>
                </div>
              )}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Username
              </label>
              <input
                type="text"
                required
                value={form.username}
                onChange={(e) => setForm({ ...form, username: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                required
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full px-4 py-2.5 rounded-lg border border-slate-300 text-sm focus:ring-2 focus:ring-sky-500 outline-none"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-semibold text-sm transition disabled:opacity-60"
            >
              {loading ? "Creating Account..." : "Create Account & Pay"}
            </button>
          </form>

          <p className="text-center text-sm text-slate-500 mt-5">
            Already registered?{" "}
            <Link
              href="/login"
              className="text-sky-600 font-semibold hover:underline"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </section>

      <dialog
        ref={dialogRef}
        className="rounded-2xl p-8 max-w-lg w-full backdrop:bg-[#0A1E3C]/75 border-0 shadow-2xl"
      >
        <div className="text-center">
          <div className="text-4xl mb-2">🎉</div>
          <h3 className="text-2xl font-extrabold text-slate-900">
            Thank You for Your Subscription!
          </h3>
          <p className="text-sm text-slate-600 mt-2">
            Account created for{" "}
            <strong className="text-slate-900">{createdUsername}</strong>.
            Complete UPI payment and WhatsApp us your username for approval.
          </p>
        </div>

        <div className="bg-slate-50 border border-dashed border-slate-300 rounded-xl p-4 mt-6 text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Optional Add-On Service
          </p>
          <p className="text-sm text-slate-700 mt-1">
            Need a complete document checklist for the Unpriced Bid? Avail our{" "}
            <strong>Detailed Tender Analysis Service</strong> at an additional
            cost.
          </p>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 mt-4 text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Payment Summary
          </p>
          <p className="text-sm text-slate-700 mt-1">
            UPI ID: <strong>{SITE_CONFIG.upiId}</strong>
            <br />
            Amount: <strong>{SITE_CONFIG.priceDisplay}</strong>
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <a
            href={whatsappContactUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center py-3 rounded-lg bg-[#25D366] text-white font-semibold text-sm"
          >
            Message on WhatsApp
          </a>
          <Link
            href="/login"
            onClick={() => dialogRef.current?.close()}
            className="w-full text-center py-2.5 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm"
          >
            Go to Login
          </Link>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            className="w-full py-2.5 rounded-lg bg-slate-200 text-slate-800 font-semibold text-sm"
          >
            Close
          </button>
        </div>
      </dialog>
    </div>
  );
}
