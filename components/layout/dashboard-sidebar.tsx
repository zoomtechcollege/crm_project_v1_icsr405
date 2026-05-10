"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { dashboardHomeLink, dashboardNavLinks } from "@/components/layout/nav-links";
import { cn } from "@/lib/utils";

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-full border-b border-zinc-200 bg-white lg:w-64 lg:border-b-0 lg:border-l">
      <div className="flex h-full flex-col">
        <div className="border-b border-zinc-200 px-4 py-4">
          <p className="text-sm text-zinc-500">לוח בקרה</p>
          <p className="text-lg font-semibold text-zinc-900">CRM קמעונאי</p>
        </div>

        <nav className="space-y-1 p-3">
          {[dashboardHomeLink, ...dashboardNavLinks].map((link) => {
            const Icon = link.icon;
            const isActive =
              link.href === "/"
                ? pathname === "/"
                : pathname === link.href || pathname.startsWith(`${link.href}/`);

            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-2 rounded-md px-3 py-2 text-sm transition-colors",
                  isActive
                    ? "bg-zinc-900 text-zinc-50"
                    : "text-zinc-700 hover:bg-zinc-100 hover:text-zinc-900",
                )}
              >
                <Icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
