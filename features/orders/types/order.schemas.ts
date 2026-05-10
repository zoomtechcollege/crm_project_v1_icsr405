import { z } from "zod";
import { ORDER_STATUSES } from "@/features/orders/types/order.types";

export const orderStatusSchema = z.enum(ORDER_STATUSES, {
  error: "יש לבחור סטטוס הזמנה תקין.",
});

export const updateOrderStatusSchema = z.object({
  status: orderStatusSchema,
});

export type UpdateOrderStatusInput = z.infer<typeof updateOrderStatusSchema>;
