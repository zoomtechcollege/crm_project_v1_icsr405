import {
  Bell,
  Box,
  LayoutDashboard,
  ShoppingCart,
  Users,
  type LucideIcon,
} from "lucide-react";

export type DashboardNavLink = {
  href: string;
  label: string;
  icon: LucideIcon;
};

export const dashboardNavLinks: DashboardNavLink[] = [
  {
    href: "/users",
    label: "משתמשים",
    icon: Users,
  },
  {
    href: "/products",
    label: "מוצרים",
    icon: Box,
  },
  {
    href: "/orders",
    label: "הזמנות",
    icon: ShoppingCart,
  },
  {
    href: "/notifications",
    label: "התראות",
    icon: Bell,
  },
];

export const dashboardHomeLink: DashboardNavLink = {
  href: "/",
  label: "דף הבית",
  icon: LayoutDashboard,
};
