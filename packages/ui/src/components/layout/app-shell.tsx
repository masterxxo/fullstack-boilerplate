import type { ReactNode } from "react";
import { Sidebar, type NavItem } from "./sidebar";

export interface AppShellProps {
  navItems: NavItem[];
  title?: string;
  /** Optional header rendered above the content area. */
  header?: ReactNode;
  children: ReactNode;
}

/** Application shell: side navigation + content area. */
export function AppShell({ navItems, title, header, children }: AppShellProps) {
  return (
    <div className="flex h-screen overflow-hidden">
      <Sidebar items={navItems} title={title} />
      <div className="flex flex-1 flex-col overflow-hidden">
        {header}
        <main className="flex-1 overflow-y-auto p-6">{children}</main>
      </div>
    </div>
  );
}
