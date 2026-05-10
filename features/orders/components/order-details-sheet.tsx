"use client";

import type { Order } from "@/features/orders/types/order.types";
import { Button } from "@/components/ui/button";

type OrderDetailsSheetProps = {
  order: Order | null;
  open: boolean;
  onClose: () => void;
};

export function OrderDetailsSheet({ order, open, onClose }: OrderDetailsSheetProps) {
  if (!open || !order) return null;

  return (
    <div className="fixed inset-0 z-40 bg-black/40" role="presentation" onClick={onClose}>
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="פרטי הזמנה"
        onClick={(event) => event.stopPropagation()}
        className="absolute left-0 top-0 h-full w-full max-w-md overflow-y-auto bg-white p-5 shadow-xl"
      >
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold">פרטי הזמנה {order.orderNumber}</h2>
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            סגירה
          </Button>
        </div>
        <div className="space-y-4 text-sm">
          <p>
            <span className="font-medium">לקוח:</span> {order.customer.fullName}
          </p>
          <p>
            <span className="font-medium">טלפון:</span> {order.customer.phone ?? "לא הוזן"}
          </p>
          <p>
            <span className="font-medium">אימייל:</span> {order.customer.email ?? "לא הוזן"}
          </p>
          <div>
            <p className="mb-2 font-medium">פריטים</p>
            <ul className="space-y-2">
              {order.items.map((item) => (
                <li key={item.id} className="rounded-md border border-zinc-200 p-3">
                  <p className="font-medium">{item.productName}</p>
                  <p className="text-zinc-600">
                    {item.sku} | כמות: {item.quantity} | מחיר ליחידה: ₪{item.unitPrice}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md bg-zinc-50 p-3">
            <p>סכום ביניים: ₪{order.subtotal}</p>
            <p>משלוח: ₪{order.shippingFee}</p>
            <p className="font-semibold">סה״כ לתשלום: ₪{order.totalAmount}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
