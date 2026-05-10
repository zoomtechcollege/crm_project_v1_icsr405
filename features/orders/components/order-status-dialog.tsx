"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { ORDER_STATUSES, type Order, type OrderStatus } from "@/features/orders/types/order.types";
import { updateOrderStatus } from "@/features/orders/services/orders.service";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";

type OrderStatusDialogProps = {
  order: Order | null;
  open: boolean;
  onClose: () => void;
  onUpdated: (order: Order) => void;
};

const statusLabels: Record<OrderStatus, string> = {
  pending: "ממתינה",
  processing: "בטיפול",
  shipped: "נשלחה",
  delivered: "נמסרה",
  cancelled: "בוטלה",
};

export function OrderStatusDialog({ order, open, onClose, onUpdated }: OrderStatusDialogProps) {
  const [selectedStatus, setSelectedStatus] = useState<OrderStatus | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  if (!open || !order) return null;

  const handleSubmit = async () => {
    setIsSaving(true);
    try {
      const updatedOrder = await updateOrderStatus(order.id, selectedStatus ?? order.status);
      onUpdated(updatedOrder);
      toast.success("סטטוס ההזמנה עודכן בהצלחה.");
      setSelectedStatus(null);
      onClose();
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="עדכון סטטוס הזמנה"
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
      >
        <h2 className="text-lg font-semibold">עדכון סטטוס להזמנה {order.orderNumber}</h2>
        <p className="mt-1 text-sm text-zinc-600">בחר סטטוס חדש ושמור את השינוי.</p>
        <select
          className="mt-4 w-full rounded-md border border-zinc-300 bg-white px-3 py-2 text-sm"
          value={selectedStatus ?? order.status}
          onChange={(event) => setSelectedStatus(event.target.value as OrderStatus)}
        >
          {ORDER_STATUSES.map((value) => (
            <option key={value} value={value}>
              {statusLabels[value]}
            </option>
          ))}
        </select>
        <div className="mt-5 flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose}>
            ביטול
          </Button>
          <Button type="button" onClick={handleSubmit} disabled={isSaving}>
            {isSaving ? "שומר..." : "שמירה"}
          </Button>
        </div>
      </div>
    </div>
  );
}
