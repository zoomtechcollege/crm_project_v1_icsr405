"use client";

import { useState } from "react";
import { EmptyState } from "@/components/shared/empty-state";
import { OrderDetailsSheet } from "@/features/orders/components/order-details-sheet";
import { OrderStatusDialog } from "@/features/orders/components/order-status-dialog";
import { OrdersTable } from "@/features/orders/components/orders-table";
import { useOrdersTable } from "@/features/orders/hooks/use-orders-table";
import type { Order } from "@/features/orders/types/order.types";

type OrdersPageClientProps = {
  initialOrders: Order[];
};

export function OrdersPageClient({ initialOrders }: OrdersPageClientProps) {
  const [orders, setOrders] = useState(initialOrders);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusOrder, setStatusOrder] = useState<Order | null>(null);
  const { filteredOrders, searchTerm, setSearchTerm, statusFilter, setStatusFilter } = useOrdersTable(orders);

  const handleOrderUpdated = (updatedOrder: Order) => {
    setOrders((previous) => previous.map((order) => (order.id === updatedOrder.id ? updatedOrder : order)));
  };

  if (orders.length === 0) {
    return <EmptyState title="אין הזמנות להצגה" description="לא נמצאו הזמנות במערכת כרגע." />;
  }

  return (
    <>
      <OrdersTable
        orders={filteredOrders}
        searchTerm={searchTerm}
        statusFilter={statusFilter}
        onSearchTermChange={setSearchTerm}
        onStatusFilterChange={setStatusFilter}
        onShowDetails={setSelectedOrder}
        onUpdateStatus={setStatusOrder}
      />
      <OrderDetailsSheet order={selectedOrder} open={Boolean(selectedOrder)} onClose={() => setSelectedOrder(null)} />
      <OrderStatusDialog
        order={statusOrder}
        open={Boolean(statusOrder)}
        onClose={() => setStatusOrder(null)}
        onUpdated={handleOrderUpdated}
      />
    </>
  );
}
