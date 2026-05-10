"use client";

import type { User } from "@/features/users/types/user.types";
import { Button } from "@/components/ui/button";

type UserDetailsDialogProps = {
  user: User | null;
  open: boolean;
  onClose: () => void;
};

const approvalLabels = {
  pending: "ממתין לאישור",
  approved: "מאושר",
  rejected: "נדחה",
} as const;

export function UserDetailsDialog({ user, open, onClose }: UserDetailsDialogProps) {
  if (!open || !user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div
        role="dialog"
        aria-modal="true"
        aria-label="פרטי משתמש"
        className="w-full max-w-md rounded-lg bg-white p-5 shadow-xl"
      >
        <h2 className="text-lg font-semibold">פרטי משתמש</h2>
        <dl className="mt-4 space-y-2 text-sm">
          <div className="flex justify-between gap-4 border-b border-zinc-100 py-2">
            <dt className="text-zinc-500">שם</dt>
            <dd className="font-medium text-zinc-900">{user.fullName}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-zinc-100 py-2">
            <dt className="text-zinc-500">אימייל</dt>
            <dd className="text-left text-zinc-900">{user.email}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-zinc-100 py-2">
            <dt className="text-zinc-500">טלפון</dt>
            <dd className="text-zinc-900">{user.phone ?? "—"}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-zinc-100 py-2">
            <dt className="text-zinc-500">תפקיד</dt>
            <dd className="text-zinc-900">{user.role}</dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-zinc-100 py-2">
            <dt className="text-zinc-500">סטטוס אישור</dt>
            <dd className="text-zinc-900">{approvalLabels[user.approvalStatus]}</dd>
          </div>
          <div className="flex justify-between gap-4 py-2">
            <dt className="text-zinc-500">חשבון פעיל</dt>
            <dd className="text-zinc-900">{user.isActive ? "כן" : "לא"}</dd>
          </div>
        </dl>
        <div className="mt-5 flex justify-end">
          <Button type="button" variant="outline" onClick={onClose}>
            סגירה
          </Button>
        </div>
      </div>
    </div>
  );
}
