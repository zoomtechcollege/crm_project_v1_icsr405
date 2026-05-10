type TableSkeletonProps = {
  rows?: number;
  columns?: number;
};

export function TableSkeleton({ rows = 5, columns = 4 }: TableSkeletonProps) {
  return (
    <div
      className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
      aria-hidden="true"
    >
      <div className="grid gap-3 border-b border-zinc-100 p-4 sm:grid-cols-4">
        {Array.from({ length: columns }).map((_, index) => (
          <div key={`head-${index}`} className="h-4 animate-pulse rounded bg-zinc-200" />
        ))}
      </div>
      <div className="space-y-3 p-4">
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <div key={`row-${rowIndex}`} className="grid gap-3 sm:grid-cols-4">
            {Array.from({ length: columns }).map((__, cellIndex) => (
              <div
                key={`cell-${rowIndex}-${cellIndex}`}
                className="h-4 animate-pulse rounded bg-zinc-100"
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
