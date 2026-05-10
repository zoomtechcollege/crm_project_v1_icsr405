import { EmptyState } from "@/components/shared/empty-state";
import { NotificationItem } from "@/features/notifications/components/notification-item";
import type { Notification } from "@/features/notifications/types/notification.types";

type NotificationsListProps = {
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
};

export function NotificationsList({ notifications, onMarkAsRead }: NotificationsListProps) {
  if (notifications.length === 0) {
    return <EmptyState title="אין התראות" description="כאשר יתקבלו עדכונים הם יופיעו כאן." />;
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <NotificationItem key={notification.id} notification={notification} onMarkAsRead={onMarkAsRead} />
      ))}
    </div>
  );
}
