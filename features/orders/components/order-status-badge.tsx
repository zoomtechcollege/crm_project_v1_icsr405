import type { OrderStatus } from "@/features/orders/types/order.types";
import { cn } from "@/lib/utils";

const statusMap: Record<OrderStatus, { label: string; className: string }> = {
  pending: { label: "ממתינה", className: "bg-amber-100 text-amber-800" },
  processing: { label: "בטיפול", className: "bg-sky-100 text-sky-800" },
  shipped: { label: "נשלחה", className: "bg-violet-100 text-violet-800" },
  delivered: { label: "נמסרה", className: "bg-emerald-100 text-emerald-800" },
  cancelled: { label: "בוטלה", className: "bg-rose-100 text-rose-800" },
};

type OrderStatusBadgeProps = {
  status: OrderStatus;
};

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span className={cn("inline-flex rounded-full px-2.5 py-1 text-xs font-medium", statusMap[status].className)}>
      {statusMap[status].label}
    </span>
  );
}
