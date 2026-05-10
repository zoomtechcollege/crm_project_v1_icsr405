import { httpClient } from "@/lib/axios";
import type { PaginatedResponse } from "@/features/_shared/types/pagination";
import type { Order, OrdersQueryParams, OrderStatus } from "@/features/orders/types/order.types";

function buildQuery(params: OrdersQueryParams = {}): URLSearchParams {
  const query = new URLSearchParams();
  if (params.page) query.set("page", String(params.page));
  if (params.pageSize) query.set("pageSize", String(params.pageSize));
  if (params.search) query.set("search", params.search);
  if (params.status && params.status !== "all") query.set("status", params.status);
  return query;
}

function getOrdersFallback(): PaginatedResponse<Order> {
  const data: Order[] = [
    {
      id: "o-1",
      orderNumber: "INV-1001",
      status: "pending",
      customer: { id: "c-1", fullName: "יונתן לוי", phone: "050-0001111" },
      items: [{ id: "i-1", productName: "מסך מחשב 24\"", sku: "MON-24", quantity: 1, unitPrice: 790 }],
      subtotal: 790,
      shippingFee: 35,
      totalAmount: 825,
      currency: "ILS",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
    {
      id: "o-2",
      orderNumber: "INV-1002",
      status: "shipped",
      customer: { id: "c-2", fullName: "שירה כהן", email: "shira@example.com" },
      items: [{ id: "i-2", productName: "מקלדת מכנית", sku: "KEY-MECH", quantity: 2, unitPrice: 350 }],
      subtotal: 700,
      shippingFee: 0,
      totalAmount: 700,
      currency: "ILS",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    },
  ];

  return {
    data,
    meta: { page: 1, pageSize: 10, totalItems: data.length, totalPages: 1 },
  };
}

export async function getOrders(params: OrdersQueryParams = {}): Promise<PaginatedResponse<Order>> {
  try {
    const query = buildQuery(params);
    const endpoint = query.size > 0 ? `/orders?${query.toString()}` : "/orders";
    const response = await httpClient.get<PaginatedResponse<Order>>(endpoint);
    return response.data;
  } catch {
    return getOrdersFallback();
  }
}

export async function getOrderById(id: string): Promise<Order> {
  const response = await httpClient.get<Order>(`/orders/${id}`);
  return response.data;
}

export async function updateOrderStatus(id: string, status: OrderStatus): Promise<Order> {
  const response = await httpClient.patch<Order>(`/orders/${id}/status`, { status });
  return response.data;
}
