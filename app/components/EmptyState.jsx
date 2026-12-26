export default function EmptyState({ message = "No tenders found." }) {
  return (
    <div className="p-10 text-center text-sm text-slate-500 border border-dashed border-slate-300 rounded-lg bg-white">
      {message}
    </div>
  );
}
