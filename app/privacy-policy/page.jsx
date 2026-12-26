// app/privacy-policy/page.jsx
export const metadata = {
  title: "Privacy Policy — IN-SITU TENDER TRADE",
};

export default function PrivacyPolicyPage() {
  return (
    <div>
      <section className="bg-[#0A1E3C] text-white py-14 px-6 border-b border-blue-900/40 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold">Privacy Policy</h1>
        <p className="text-slate-400 mt-2 text-sm">
          Last updated: December 2026
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
          <p>
            IN-SITU TENDER TRADE is an independent information platform. We are
            not affiliated with GeM or any government procurement authority.
          </p>
          <h2 className="text-lg font-bold text-slate-900">
            Information We Collect
          </h2>
          <p>
            When you register for a Pro subscription, we collect your username,
            email address, and payment confirmation details shared via
            WhatsApp/UPI. We do not store card or bank credentials.
          </p>
          <h2 className="text-lg font-bold text-slate-900">How We Use Data</h2>
          <p>
            Data is used solely to manage your account, approve subscriptions,
            send tender alerts, and track document downloads for security and
            usage logs.
          </p>
          <h2 className="text-lg font-bold text-slate-900">Contact</h2>
          <p>
            For privacy requests, email{" "}
            <a
              href="mailto:info@insitutender.com"
              className="text-sky-600 font-semibold"
            >
              info@insitutender.com
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}
