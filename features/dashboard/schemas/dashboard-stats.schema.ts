import { z } from "zod";

export const storeDashboardStatsSchema = z.object({
  totalInventoryUnits: z.coerce.number().int().nonnegative(),
  completedOrdersCount: z.coerce.number().int().nonnegative(),
  totalUsersCount: z.coerce.number().int().nonnegative(),
  pendingApprovalUsersCount: z.coerce.number().int().nonnegative(),
  incompletePurchasesCount: z.coerce.number().int().nonnegative(),
});

export type StoreDashboardStatsParsed = z.infer<typeof storeDashboardStatsSchema>;
