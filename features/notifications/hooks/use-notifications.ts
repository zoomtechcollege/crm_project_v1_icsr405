"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import {
  getNotifications,
  markAllAsRead as markAllAsReadRequest,
  markAsRead as markAsReadRequest,
} from "@/features/notifications/services/notifications.service";
import type { Notification } from "@/features/notifications/types/notification.types";

export function useNotifications(initialNotifications: Notification[] = []) {
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [isLoading, setIsLoading] = useState(false);

  const unreadCount = useMemo(
    () => notifications.reduce((total, notification) => total + (notification.isRead ? 0 : 1), 0),
    [notifications],
  );

  const refresh = useCallback(async () => {
    setIsLoading(true);
    try {
      const response = await getNotifications();
      setNotifications(response.data);
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const markAsRead = useCallback(async (id: string) => {
    try {
      await markAsReadRequest(id);
      setNotifications((prev) => prev.map((item) => (item.id === id ? { ...item, isRead: true } : item)));
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    }
  }, []);

  const markAllAsRead = useCallback(async () => {
    try {
      await markAllAsReadRequest();
      setNotifications((prev) => prev.map((item) => ({ ...item, isRead: true })));
      toast.success("כל ההתראות סומנו כנקראו.");
    } catch (error) {
      toast.error(getFriendlyErrorMessage(error));
    }
  }, []);

  useEffect(() => {
    let initialRefreshTimer: number | null = null;
    if (initialNotifications.length === 0) {
      initialRefreshTimer = window.setTimeout(() => {
        void refresh();
      }, 0);
    }

    const timer = window.setInterval(() => {
      void refresh();
    }, 30000);

    return () => {
      if (initialRefreshTimer) {
        window.clearTimeout(initialRefreshTimer);
      }
      window.clearInterval(timer);
    };
  }, [initialNotifications.length, refresh]);

  return {
    notifications,
    unreadCount,
    isLoading,
    refresh,
    markAsRead,
    markAllAsRead,
  };
}
