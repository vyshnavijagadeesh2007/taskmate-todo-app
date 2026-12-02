interface StatsStripProps {
  totalCount: number;
  completedCount: number;
  pendingCount: number;
}

export function StatsStrip({ totalCount, completedCount, pendingCount }: StatsStripProps) {
  const completionRate = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  return (
    <section
      aria-label="Task summary"
      className="grid grid-cols-2 sm:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-slate-200 rounded-xl border border-slate-200 bg-white"
    >
      <div className="px-5 py-4">
        <p className="text-xs font-medium text-slate-500">Total Tasks</p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-slate-900">
          {totalCount}
        </p>
      </div>

      <div className="px-5 py-4 border-l border-slate-200 sm:border-l-0">
        <p className="text-xs font-medium text-slate-500">Pending Tasks</p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-amber-700">
          {pendingCount}
        </p>
      </div>

      <div className="px-5 py-4">
        <p className="text-xs font-medium text-slate-500">Completed Tasks</p>
        <p className="mt-1 font-mono text-2xl font-semibold tabular-nums text-emerald-700">
          {completedCount}
        </p>
      </div>

      <div className="px-5 py-4 border-l border-slate-200 sm:border-l-0">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-medium text-slate-500">Completion</p>
          <span className="font-mono text-xs font-medium tabular-nums text-slate-700">
            {completionRate}%
          </span>
        </div>
        <div
          className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100"
          role="progressbar"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-label="Task completion progress"
        >
          <svg
            viewBox="0 0 100 8"
            preserveAspectRatio="none"
            className="block h-full w-full"
            aria-hidden="true"
          >
            <rect
              x="0"
              y="0"
              width={completionRate}
              height="8"
              rx="4"
              className="fill-blue-600 transition-all duration-200"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
