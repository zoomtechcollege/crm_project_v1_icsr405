import { httpClient } from "@/lib/axios";
import type { PaginatedResponse } from "@/features/_shared/types/pagination";
import type { Notification } from "@/features/notifications/types/notification.types";

function fallbackNotifications(): PaginatedResponse<Notification> {
  const data: Notification[] = [
    {
      id: "n-1",
      title: "הזמנה חדשה התקבלה",
      body: "התקבלה הזמנה חדשה מספר INV-1003.",
      isRead: false,
      createdAt: new Date().toISOString(),
      type: "order",
    },
    {
      id: "n-2",
      title: "מלאי נמוך",
      body: "המלאי של מקלדת מכנית ירד מתחת לסף שהוגדר.",
      isRead: true,
      createdAt: new Date(Date.now() - 1000 * 60 * 55).toISOString(),
      type: "inventory",
    },
  ];

  return {
    data,
    meta: { page: 1, pageSize: 10, totalItems: data.length, totalPages: 1 },
  };
}

export async function getNotifications(): Promise<PaginatedResponse<Notification>> {
  try {
    const response = await httpClient.get<PaginatedResponse<Notification>>("/notifications");
    return response.data;
  } catch {
    return fallbackNotifications();
  }
}

export async function getUnreadCount(): Promise<{ unreadCount: number }> {
  const response = await httpClient.get<{ unreadCount: number }>("/notifications/unread-count");
  return response.data;
}

export async function markAsRead(id: string): Promise<void> {
  await httpClient.patch(`/notifications/${id}/read`);
}

export async function markAllAsRead(): Promise<void> {
  await httpClient.patch("/notifications/read-all");
}
