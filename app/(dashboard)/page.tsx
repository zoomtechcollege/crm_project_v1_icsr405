import { RoutePageHeader } from "@/components/layout/route-page-header";
import { DashboardStatsCards } from "@/features/dashboard/components/dashboard-stats-cards";
import { getStoreDashboardStats } from "@/features/dashboard/services/dashboard.service";

export default async function DashboardHomePage() {
  const stats = await getStoreDashboardStats();

  return (
    <section className="space-y-6">
      <RoutePageHeader
        title="דף הבית"
        description="לוח בקרה עם נתונים מרוכזים מהחנות: מלאי, הזמנות, משתמשים ורכישות פתוחות."
      />
      <DashboardStatsCards stats={stats} />
    </section>
  );
}
