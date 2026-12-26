// app/about/page.jsx
export const metadata = {
  title: "About Us — IN-SITU TENDER TRADE",
  description:
    "India's dedicated tender portal exclusively for in-situ machining contractors and agencies.",
};

export default function AboutPage() {
  return (
    <div>
      <section className="bg-[#0A1E3C] text-white py-16 px-6 border-b border-blue-900/40 text-center">
        <div className="max-w-4xl mx-auto">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-sky-300 bg-sky-500/10 border border-sky-500/30 px-4 py-1.5 rounded-full mb-4">
            Our Mission
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold">
            Empowering In-Situ Machining Contractors
          </h1>
          <p className="text-slate-400 mt-4 max-w-2xl mx-auto">
            We are an independent B2B tender aggregator focused exclusively on
            in-situ machining opportunities across India.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-6 py-12">
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-10 space-y-6 text-sm text-slate-700 leading-relaxed">
          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              The Problem We Solve
            </h2>
            <p>
              Major government portals publish thousands of tenders daily.
              Searching through unrelated IT, construction, and supply notices
              to find a single line boring, flange facing, or valve machining
              job wastes valuable time.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              What We Do
            </h2>
            <p>
              IN-SITU TENDER TRADE filters out the noise. Every listed tender is
              specific to in-situ machining services including shaft machining,
              line boring, journal machining, valve repair, rebabbitting, and
              bore restoration.
            </p>
          </div>

          <div>
            <h2 className="text-lg font-bold text-slate-900 mb-2">
              Why Contractors Trust Us
            </h2>
            <p>
              We provide verified references, official procurement links,
              downloadable tender documents for Pro subscribers, and deadline
              alerts so contractors can focus on bidding rather than searching.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
