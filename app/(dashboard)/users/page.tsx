import { RoutePageHeader } from "@/components/layout/route-page-header";
import { UsersPageClient } from "@/features/users/components/users-page-client";
import { getUsers } from "@/features/users/services/users.service";

export default async function UsersPage() {
  const result = await getUsers({ page: 1, pageSize: 50 });

  return (
    <section className="space-y-6">
      <RoutePageHeader
        title="ניהול משתמשים"
        description="צפייה, עריכת פרופיל, אישור או דחייה של משתמשים חדשים, והשבתת חשבונות פעילים."
      />
      <UsersPageClient initialUsers={result.data} />
    </section>
  );
}
