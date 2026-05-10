"use client";

import { useState } from "react";
import { toast } from "sonner";
import { EmptyState } from "@/components/shared/empty-state";
import { ErrorState } from "@/components/shared/error-state";
import { TableSkeleton } from "@/components/shared/table-skeleton";

type PreviewMode = "loading" | "empty" | "error";

const modeLabels: Record<PreviewMode, string> = {
  loading: "טעינה",
  empty: "ריק",
  error: "שגיאה",
};

export function HomePageClientActions() {
  const [mode, setMode] = useState<PreviewMode>("loading");

  return (
    <section className="mt-5 space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        {(Object.keys(modeLabels) as PreviewMode[]).map((currentMode) => (
          <button
            key={currentMode}
            type="button"
            onClick={() => setMode(currentMode)}
            aria-pressed={mode === currentMode}
            className="rounded-md border border-zinc-300 bg-white px-3 py-1.5 text-sm font-medium transition hover:bg-zinc-100 aria-pressed:border-zinc-900 aria-pressed:bg-zinc-900 aria-pressed:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
          >
            תצוגת {modeLabels[currentMode]}
          </button>
        ))}
        <button
          type="button"
          onClick={() =>
            toast.success("נשמר בהצלחה", {
              description: "הפעולה לדוגמה הושלמה והמערכת מוכנה לחיבור לפיצ'רים.",
            })
          }
          className="rounded-md bg-zinc-900 px-3 py-1.5 text-sm font-medium text-white transition hover:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-700"
        >
          הצג Toast לדוגמה
        </button>
      </div>

      {mode === "loading" ? <TableSkeleton /> : null}
      {mode === "empty" ? (
        <EmptyState title="אין נתונים להצגה" description="כאשר תתווסף אינטגרציית API, הרשימה תופיע כאן." />
      ) : null}
      {mode === "error" ? (
        <ErrorState
          title="נכשלה טעינת הנתונים"
          message="בדיקה לדוגמה של שגיאת מערכת. ניתן לנסות שוב או לרענן את הדף."
          onRetry={() => toast.info("מנסה לטעון מחדש")}
        />
      ) : null}
    </section>
  );
}
