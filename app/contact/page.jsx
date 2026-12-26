// app/contact/page.jsx
export const metadata = {
  title: "Contact Us — IN-SITU TENDER TRADE",
  description:
    "Contact IN-SITU TENDER TRADE for tender listings, subscriptions, or custom machining requirements.",
};

export default function ContactPage() {
  return (
    <div>
      <section className="bg-[#0A1E3C] text-white py-16 px-6 border-b border-blue-900/40 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-sky-300 bg-sky-500/10 border border-sky-500/30 px-4 py-1.5 rounded-full mb-4">
            Get in Touch
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold">Contact Us</h1>
          <p className="text-slate-400 mt-3 max-w-xl mx-auto">
            Need help with a subscription, tender document, or custom machining
            requirement? Talk to our team directly.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              WhatsApp / Phone
            </h2>
            <p className="text-sm text-slate-600 mb-4">
              Fastest response for subscription approval and document support.
            </p>
            <a
              href="https://wa.me/919876543210"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-full py-3 rounded-lg bg-[#25D366] text-white font-semibold text-sm"
            >
              Message on WhatsApp
            </a>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-2">Email</h2>
            <p className="text-sm text-slate-600 mb-4">
              For invoices, agency partnerships, and general queries.
            </p>
            <a
              href="mailto:info@insitutender.com"
              className="inline-flex items-center justify-center w-full py-3 rounded-lg bg-sky-500 hover:bg-sky-600 text-white font-semibold text-sm transition"
            >
              info@insitutender.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
