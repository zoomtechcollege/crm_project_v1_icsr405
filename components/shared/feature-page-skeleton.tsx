import { TableSkeleton } from "@/components/shared/table-skeleton";

export function FeaturePageSkeleton() {
  return (
    <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 p-4 sm:p-6">
      <div className="space-y-2">
        <div className="h-8 w-56 animate-pulse rounded bg-zinc-200" />
        <div className="h-4 w-80 animate-pulse rounded bg-zinc-100" />
      </div>
      <TableSkeleton />
    </main>
  );
}
