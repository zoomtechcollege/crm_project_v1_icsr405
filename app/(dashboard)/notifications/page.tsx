import { ErrorState } from "@/components/shared/error-state";
import { getFriendlyErrorMessage } from "@/features/_shared/utils/error-messages";
import { NotificationsPageClient } from "@/features/notifications/components/notifications-page-client";
import { getNotifications } from "@/features/notifications/services/notifications.service";

export default async function NotificationsPage() {
  let notificationsResult: Awaited<ReturnType<typeof getNotifications>> | undefined;
  let loadError: unknown;

  try {
    notificationsResult = await getNotifications();
    loadError = undefined;
  } catch (error) {
    loadError = error;
    notificationsResult = undefined;
  }

  if (loadError !== undefined) {
    return <ErrorState title="טעינת ההתראות נכשלה" message={getFriendlyErrorMessage(loadError)} />;
  }

  if (!notificationsResult) {
    return (
      <ErrorState title="טעינת ההתראות נכשלה" message="לא התקבלו נתונים מהשרת." />
    );
  }

  return (
    <div className="space-y-4">
      <header>
        <h1 className="text-2xl font-semibold">מרכז התראות</h1>
        <p className="mt-1 text-sm text-zinc-600">מעקב אחרי עדכוני מערכת, הזמנות ומלאי בזמן אמת.</p>
      </header>
      <NotificationsPageClient initialNotifications={notificationsResult.data} />
    </div>
  );
}
