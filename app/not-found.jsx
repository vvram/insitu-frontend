import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-6 py-24 text-center">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Page Not Found</h1>
      <p className="text-slate-600 mb-8">The tender or page you're looking for does not exist or has been removed.</p>
      <Link href="/" className="inline-block bg-sky-500 hover:bg-sky-600 text-white font-semibold px-6 py-3 rounded-xl transition">
        Back to Homepage
      </Link>
    </div>
  );
}