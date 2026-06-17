/** Visible freshness badge — E-E-A-T signal on hub and guide pages. */
export function SeoLastUpdated({
  dateTime,
  className = '',
}: {
  dateTime: string;
  className?: string;
}) {
  const label = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric' }).format(
    new Date(dateTime),
  );

  return (
    <div
      className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 text-xs font-bold ${className}`}
    >
      Updated <time dateTime={dateTime}>{label}</time>
    </div>
  );
}
