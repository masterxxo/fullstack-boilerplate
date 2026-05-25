"use client";

import type { ReactNode } from "react";
import { Home, Settings, Users } from "lucide-react";
import { AppShell, type NavItem } from "@repo/ui";

const navItems: NavItem[] = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/dashboard/users", label: "Users", icon: Users },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

/** Client wrapper that holds the nav config (icons) on the client side. */
export function DashboardShell({ children }: { children: ReactNode }) {
  return (
    <AppShell navItems={navItems} title="App Base">
      {children}
    </AppShell>
  );
}
