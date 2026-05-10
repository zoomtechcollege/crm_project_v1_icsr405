import Link from "next/link";
import { EmptyState } from "@/components/shared/empty-state";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-2xl items-center p-4 sm:p-6">
      <EmptyState
        title="העמוד לא נמצא"
        description="ייתכן שהקישור שגוי או שהעמוד הוסר. ניתן לחזור לדף הבית ולהמשיך משם."
        action={
          <Link
            href="/"
            className="inline-flex items-center rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
          >
            חזרה לדף הבית
          </Link>
        }
      />
    </main>
  );
}
