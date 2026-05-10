"use client";

import { Bell } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { NotificationsDropdown } from "@/features/notifications/components/notifications-dropdown";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";

export function NotificationBell() {
  const [open, setOpen] = useState(false);
  const { notifications, unreadCount, markAsRead, markAllAsRead } = useNotifications();

  return (
    <div className="relative">
      <Button
        type="button"
        variant="outline"
        size="icon"
        aria-label="התראות"
        onClick={() => setOpen((value) => !value)}
      >
        <Bell className="size-4" />
      </Button>
      {unreadCount > 0 ? (
        <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-600 px-1 text-[11px] font-semibold text-white">
          {unreadCount}
        </span>
      ) : null}
      <NotificationsDropdown
        open={open}
        notifications={notifications}
        onMarkAsRead={markAsRead}
        onMarkAllAsRead={markAllAsRead}
      />
    </div>
  );
}
