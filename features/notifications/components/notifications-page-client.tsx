"use client";

import { useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { NotificationsList } from "@/features/notifications/components/notifications-list";
import { useNotifications } from "@/features/notifications/hooks/use-notifications";
import type { Notification } from "@/features/notifications/types/notification.types";

type NotificationsPageClientProps = {
  initialNotifications: Notification[];
};

export function NotificationsPageClient({ initialNotifications }: NotificationsPageClientProps) {
  const [filter, setFilter] = useState<"all" | "read" | "unread">("all");
  const { notifications, unreadCount, markAsRead, markAllAsRead, refresh, isLoading } =
    useNotifications(initialNotifications);

  const filteredNotifications = useMemo(() => {
    if (filter === "read") return notifications.filter((item) => item.isRead);
    if (filter === "unread") return notifications.filter((item) => !item.isRead);
    return notifications;
  }, [filter, notifications]);

  return (
    <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex gap-2">
          <Button type="button" variant={filter === "all" ? "default" : "outline"} size="sm" onClick={() => setFilter("all")}>
            הכל
          </Button>
          <Button type="button" variant={filter === "unread" ? "default" : "outline"} size="sm" onClick={() => setFilter("unread")}>
            לא נקראו ({unreadCount})
          </Button>
          <Button type="button" variant={filter === "read" ? "default" : "outline"} size="sm" onClick={() => setFilter("read")}>
            נקראו
          </Button>
        </div>
        <div className="flex gap-2">
          <Button type="button" variant="outline" size="sm" onClick={() => void refresh()} disabled={isLoading}>
            {isLoading ? "מרענן..." : "רענון"}
          </Button>
          <Button type="button" size="sm" onClick={() => void markAllAsRead()}>
            סמן הכל כנקרא
          </Button>
        </div>
      </div>
      <NotificationsList notifications={filteredNotifications} onMarkAsRead={(id) => void markAsRead(id)} />
    </section>
  );
}
