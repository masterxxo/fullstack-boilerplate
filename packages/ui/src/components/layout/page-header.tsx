import type { ReactNode } from "react";
import { cn } from "@repo/shared";

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  /** Slot for actions (e.g. buttons) aligned to the right. */
  actions?: ReactNode;
  className?: string;
}

/** Page header: title + optional subtitle + actions slot. */
export function PageHeader({ title, subtitle, actions, className }: PageHeaderProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-2 border-b pb-4 sm:flex-row sm:items-center sm:justify-between",
        className,
      )}
    >
      <div className="space-y-1">
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        {subtitle ? <p className="text-sm text-muted-foreground">{subtitle}</p> : null}
      </div>
      {actions ? <div className="flex items-center gap-2">{actions}</div> : null}
    </div>
  );
}
