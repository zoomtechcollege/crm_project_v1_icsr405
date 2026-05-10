import type { Notification } from "@/features/notifications/types/notification.types";
import { Button } from "@/components/ui/button";

type NotificationItemProps = {
  notification: Notification;
  onMarkAsRead: (id: string) => void;
};

export function NotificationItem({ notification, onMarkAsRead }: NotificationItemProps) {
  return (
    <article className={`rounded-md border p-3 ${notification.isRead ? "border-zinc-200 bg-white" : "border-sky-200 bg-sky-50"}`}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <h3 className="text-sm font-semibold text-zinc-900">{notification.title}</h3>
          <p className="text-xs text-zinc-700">{notification.body}</p>
          <p className="text-[11px] text-zinc-500">{new Date(notification.createdAt).toLocaleString("he-IL")}</p>
        </div>
        {!notification.isRead ? (
          <Button type="button" variant="ghost" size="sm" onClick={() => onMarkAsRead(notification.id)}>
            סמן כנקרא
          </Button>
        ) : null}
      </div>
    </article>
  );
}
