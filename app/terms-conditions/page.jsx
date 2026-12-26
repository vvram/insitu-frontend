// app/terms-conditions/page.jsx
export const metadata = {
  title: "Terms & Conditions — IN-SITU TENDER TRADE",
};

export default function TermsPage() {
  return (
    <div>
      <section className="bg-[#0A1E3C] text-white py-14 px-6 border-b border-blue-900/40 text-center">
        <h1 className="text-3xl md:text-4xl font-extrabold">
          Terms & Conditions
        </h1>
        <p className="text-slate-400 mt-2 text-sm">
          Last updated: December 2026
        </p>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 space-y-5 text-sm text-slate-700 leading-relaxed">
          <p>
            By accessing IN-SITU TENDER TRADE, you agree to these terms. Tender
            information is provided for reference only. Users must verify bid
            numbers, dates, EMD, and eligibility on official procurement portals
            before participating.
          </p>
          <h2 className="text-lg font-bold text-slate-900">Subscriptions</h2>
          <p>
            Pro subscriptions are activated after manual UPI payment
            verification. Access is valid for 30 days unless renewed. Sharing
            login credentials or downloaded tender documents publicly is
            prohibited.
          </p>
          <h2 className="text-lg font-bold text-slate-900">
            Limitation of Liability
          </h2>
          <p>
            We are not responsible for changes, cancellations, or extensions
            made by government buyers on official portals. Always rely on
            official tender documents for final bidding decisions.
          </p>
        </div>
      </section>
    </div>
  );
}
