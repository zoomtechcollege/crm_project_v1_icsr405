"use client";

import { useMemo, useState } from "react";
import type { Order, OrderStatus } from "@/features/orders/types/order.types";

export function useOrdersTable(initialOrders: Order[]) {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState<OrderStatus | "all">("all");

  const filteredOrders = useMemo(() => {
    const normalized = searchTerm.trim().toLowerCase();
    return initialOrders.filter((order) => {
      const matchesStatus = statusFilter === "all" || order.status === statusFilter;
      const matchesSearch =
        normalized.length === 0 ||
        order.orderNumber.toLowerCase().includes(normalized) ||
        order.customer.fullName.toLowerCase().includes(normalized);
      return matchesStatus && matchesSearch;
    });
  }, [initialOrders, searchTerm, statusFilter]);

  return {
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    filteredOrders,
  };
}
