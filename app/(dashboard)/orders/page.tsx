import { RoutePageHeader } from "@/components/layout/route-page-header";

export default function OrdersPage() {
  return (
    <section>
      <RoutePageHeader
        title="ניהול הזמנות"
        description="כאן יופיעו טבלת הזמנות, סטטוסים וצפייה בפרטי הזמנה."
      />
      <div className="rounded-xl border border-dashed border-zinc-300 bg-white p-8 text-center text-zinc-600">
        תוכן מודול ההזמנות יושלם בשלב הפיצ׳ר הייעודי.
      </div>
    </section>
  );
}
