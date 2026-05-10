import type { Id } from "@/types/common";

export type NotificationType = "order" | "inventory" | "system";

export interface Notification {
  id: Id;
  title: string;
  body: string;
  isRead: boolean;
  createdAt: string;
  type: NotificationType;
}
