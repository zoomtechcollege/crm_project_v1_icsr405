import Link from "next/link";
import type { StoreDashboardStats } from "@/features/dashboard/types/store-dashboard-stats.types";

type DashboardStatsCardsProps = {
  stats: StoreDashboardStats;
};

const statItems: {
  key: keyof StoreDashboardStats;
  label: string;
  hint: string;
}[] = [
  {
    key: "totalInventoryUnits",
    label: "סה״כ יחידות במלאי",
    hint: "מספר יחידות זמינות במחסן לכל המוצרים.",
  },
  {
    key: "completedOrdersCount",
    label: "הזמנות שבוצעו",
    hint: "הזמנות שהושלמו בהצלחה.",
  },
  {
    key: "totalUsersCount",
    label: "משתמשים רשומים",
    hint: "סה״כ משתמשים במערכת.",
  },
  {
    key: "pendingApprovalUsersCount",
    label: "ממתינים לאישור",
    hint: "משתמשים חדשים שטרם אושרו.",
  },
  {
    key: "incompletePurchasesCount",
    label: "רכישות שלא הושלמו",
    hint: "עגלות או הזמנות שלא נסגרו.",
  },
];

export function DashboardStatsCards({ stats }: DashboardStatsCardsProps) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {statItems.map((item) => (
          <article
            key={item.key}
            className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm"
          >
            <h3 className="text-sm font-medium text-zinc-600">{item.label}</h3>
            <p className="mt-2 text-3xl font-semibold tabular-nums text-zinc-900">
              {stats[item.key].toLocaleString("he-IL")}
            </p>
            <p className="mt-2 text-xs leading-5 text-zinc-500">{item.hint}</p>
          </article>
        ))}
      </div>

      <section className="rounded-xl border border-zinc-200 bg-white p-5 shadow-sm">
        <h3 className="text-sm font-semibold text-zinc-900">קישורים מהירים</h3>
        <ul className="mt-3 flex flex-wrap gap-2 text-sm">
          <li>
            <Link
              href="/orders"
              className="rounded-md border border-zinc-200 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-50"
            >
              הזמנות
            </Link>
          </li>
          <li>
            <Link
              href="/users"
              className="rounded-md border border-zinc-200 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-50"
            >
              משתמשים
            </Link>
          </li>
          <li>
            <Link
              href="/products"
              className="rounded-md border border-zinc-200 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-50"
            >
              מוצרים
            </Link>
          </li>
          <li>
            <Link
              href="/notifications"
              className="rounded-md border border-zinc-200 px-3 py-1.5 text-zinc-700 transition hover:bg-zinc-50"
            >
              התראות
            </Link>
          </li>
        </ul>
      </section>
    </div>
  );
}
