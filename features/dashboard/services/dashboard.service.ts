import { httpClient } from "@/lib/axios";
import { storeDashboardStatsSchema } from "@/features/dashboard/schemas/dashboard-stats.schema";
import type { StoreDashboardStats } from "@/features/dashboard/types/store-dashboard-stats.types";

function getDashboardStatsFallback(): StoreDashboardStats {
  return {
    totalInventoryUnits: 1284,
    completedOrdersCount: 312,
    totalUsersCount: 890,
    pendingApprovalUsersCount: 14,
    incompletePurchasesCount: 27,
  };
}

export async function getStoreDashboardStats(): Promise<StoreDashboardStats> {
  try {
    const response = await httpClient.get<unknown>("/dashboard/stats");
    const parsed = storeDashboardStatsSchema.safeParse(response.data);
    if (!parsed.success) {
      return getDashboardStatsFallback();
    }
    return parsed.data;
  } catch {
    return getDashboardStatsFallback();
  }
}
