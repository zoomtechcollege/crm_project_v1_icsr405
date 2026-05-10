"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";

export function DashboardHeader() {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b border-zinc-200 bg-white px-4 sm:px-6">
      <div>
        <p className="text-xs text-zinc-500">ברוך הבא</p>
        <h1 className="text-base font-semibold text-zinc-900 sm:text-lg">מערכת CRM</h1>
      </div>

      <div className="flex items-center gap-3">
        <Link
          href="/notifications"
          aria-label="מעבר לדף התראות"
          className={buttonVariants({ variant: "outline", size: "icon" })}
        >
          <Bell className="h-4 w-4" />
        </Link>
      </div>
    </header>
  );
}
