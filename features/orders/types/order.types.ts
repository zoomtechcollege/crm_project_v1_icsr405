import type { Id, TimestampedEntity } from "@/types/common";

export const ORDER_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"] as const;

export type OrderStatus = (typeof ORDER_STATUSES)[number];

export interface OrderItem {
  id: Id;
  productName: string;
  sku: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderCustomer {
  id: Id;
  fullName: string;
  phone?: string;
  email?: string;
}

export interface Order extends TimestampedEntity {
  id: Id;
  orderNumber: string;
  status: OrderStatus;
  customer: OrderCustomer;
  items: OrderItem[];
  subtotal: number;
  shippingFee: number;
  totalAmount: number;
  currency: "ILS";
}

export interface OrdersQueryParams {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: OrderStatus | "all";
}
