function SummaryCard({ title, value, hint, accent }) {
  return (
    <div className="glass-card overflow-hidden p-[1px]">
      <div className="rounded-[calc(1.5rem-1px)] bg-white p-5">
        <div className={`mb-4 h-2 w-14 rounded-full ${accent}`} />
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-3 text-3xl font-semibold text-slate-900">{value}</p>
        <p className="mt-2 text-sm text-slate-500">{hint}</p>
      </div>
    </div>
  );
}

export default SummaryCard;
