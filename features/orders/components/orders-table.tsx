"use client";

import type { Order, OrderStatus } from "@/features/orders/types/order.types";
import { OrderStatusBadge } from "@/features/orders/components/order-status-badge";
import { Button } from "@/components/ui/button";
import { ORDER_STATUSES } from "@/features/orders/types/order.types";

const statusFilterLabels: Record<OrderStatus | "all", string> = {
  all: "כל הסטטוסים",
  pending: "ממתינה",
  processing: "בטיפול",
  shipped: "נשלחה",
  delivered: "נמסרה",
  cancelled: "בוטלה",
};

type OrdersTableProps = {
  orders: Order[];
  searchTerm: string;
  statusFilter: OrderStatus | "all";
  onSearchTermChange: (value: string) => void;
  onStatusFilterChange: (value: OrderStatus | "all") => void;
  onShowDetails: (order: Order) => void;
  onUpdateStatus: (order: Order) => void;
};

export function OrdersTable({
  orders,
  searchTerm,
  statusFilter,
  onSearchTermChange,
  onStatusFilterChange,
  onShowDetails,
  onUpdateStatus,
}: OrdersTableProps) {
  return (
    <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={searchTerm}
          onChange={(event) => onSearchTermChange(event.target.value)}
          placeholder="חיפוש לפי מספר הזמנה או לקוח"
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm sm:max-w-sm"
        />
        <select
          value={statusFilter}
          onChange={(event) => onStatusFilterChange(event.target.value as OrderStatus | "all")}
          className="w-full rounded-md border border-zinc-300 px-3 py-2 text-sm sm:max-w-56"
        >
          <option value="all">{statusFilterLabels.all}</option>
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {statusFilterLabels[value]}
            </option>
          ))}
        </select>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[700px] text-sm">
          <thead>
            <tr className="border-b border-zinc-200 text-right text-zinc-600">
              <th className="p-2">מס׳ הזמנה</th>
              <th className="p-2">לקוח</th>
              <th className="p-2">סטטוס</th>
              <th className="p-2">תאריך יצירה</th>
              <th className="p-2">סה״כ</th>
              <th className="p-2">פעולות</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-zinc-100">
                <td className="p-2 font-medium">{order.orderNumber}</td>
                <td className="p-2">{order.customer.fullName}</td>
                <td className="p-2">
                  <OrderStatusBadge status={order.status} />
                </td>
                <td className="p-2">{new Date(order.createdAt).toLocaleDateString("he-IL")}</td>
                <td className="p-2">₪{order.totalAmount}</td>
                <td className="p-2">
                  <div className="flex gap-2">
                    <Button type="button" variant="outline" size="sm" onClick={() => onShowDetails(order)}>
                      פרטים
                    </Button>
                    <Button type="button" size="sm" onClick={() => onUpdateStatus(order)}>
                      עדכון סטטוס
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
