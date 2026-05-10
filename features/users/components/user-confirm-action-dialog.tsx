"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import {
  approveUser,
  deactivateUser,
  rejectUser,
} from "@/features/users/services/users.service";
import type { User } from "@/features/users/types/user.types";

export type UserConfirmAction = "approve" | "reject" | "deactivate";

type UserConfirmActionDialogProps = {
  user: User | null;
  action: UserConfirmAction | null;
  open: boolean;
  onClose: () => void;
  onDone: (user: User) => void;
};

const copy: Record<
  UserConfirmAction,
  { title: string; description: string; confirm: string; variant: "default" | "outline" }
> = {
  approve: {
    title: "אישור משתמש",
    description: "המשתמש יקבל גישה למערכת לאחר האישור.",
    confirm: "אשר משתמש",
    variant: "default",
  },
  reject: {
    title: "דחיית משתמש",
    description: "המשתמש יסומן כנדחה ולא יוכל להתחבר עד לטיפול נוסף.",
    confirm: "דחה בקשה",
    variant: "outline",
  },
  deactivate: {
    title: "השבתת משתמש",
    description: "החשבון יסומן כלא פעיל. ניתן יהיה להפעיל מחדש מהשרת אם נדרש.",
    confirm: "השבת חשבון",
    variant: "outline",
  },
};

export function UserConfirmActionDialog({
  user,
  action,
  open,
  onClose,
  onDone,
}: UserConfirmActionDialogProps) {
  const [pending, setPending] = useState(false);

  if (!open || !user || !action) return null;

  const meta = copy[action];

  const run = async () => {
    setPending(true);
    try {
      let updated: User;
      if (action === "approve") updated = await approveUser(user.id);
      else if (action === "reject") updated = await rejectUser(user.id);
      else updated = await deactivateUser(user.id);
      onDone(updated);
      toast.success("הפעולה בוצעה בהצלחה.");
      onClose();
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    } finally {
      setPending(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-user-title"
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
      >
        <h2 id="confirm-user-title" className="text-lg font-semibold">
          {meta.title}
        </h2>
        <p className="mt-2 text-sm text-zinc-600">
          {user.fullName} ({user.email})
        </p>
        <p className="mt-2 text-sm text-zinc-700">{meta.description}</p>
        <div className="mt-5 flex justify-end gap-2">
          <Button type="button" variant="outline" onClick={onClose} disabled={pending}>
            ביטול
          </Button>
          <Button type="button" variant={meta.variant === "outline" ? "outline" : "default"} onClick={run} disabled={pending}>
            {pending ? "מבצע..." : meta.confirm}
          </Button>
        </div>
      </div>
    </div>
  );
}
