"use client";

import Link from "next/link";
import type { Notification } from "@/features/notifications/types/notification.types";
import { NotificationsList } from "@/features/notifications/components/notifications-list";
import { Button } from "@/components/ui/button";

type NotificationsDropdownProps = {
  open: boolean;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
};

export function NotificationsDropdown({
  open,
  notifications,
  onMarkAsRead,
  onMarkAllAsRead,
}: NotificationsDropdownProps) {
  if (!open) return null;

  return (
    <div className="absolute left-0 top-11 z-50 w-[360px] rounded-lg border border-zinc-200 bg-white p-3 shadow-lg">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-semibold">התראות</p>
        <Button type="button" variant="ghost" size="sm" onClick={onMarkAllAsRead}>
          סמן הכל כנקרא
        </Button>
      </div>
      <div className="max-h-80 overflow-y-auto">
        <NotificationsList notifications={notifications.slice(0, 5)} onMarkAsRead={onMarkAsRead} />
      </div>
      <div className="mt-3 border-t border-zinc-100 pt-2 text-left">
        <Link className="text-sm font-medium text-zinc-700 underline-offset-4 hover:underline" href="/notifications">
          מעבר לכל ההתראות
        </Link>
      </div>
    </div>
  );
}
