import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@repo/shared";

export interface EmptyStateProps {
  icon?: LucideIcon;
  title: string;
  description?: string;
  /** Optional action (e.g. a CTA button). */
  action?: ReactNode;
  className?: string;
}

/** Empty state for lists/views without data. */
export function EmptyState({ icon: Icon, title, description, action, className }: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-10 text-center",
        className,
      )}
    >
      {Icon ? <Icon className="h-10 w-10 text-muted-foreground" /> : null}
      <div className="space-y-1">
        <h3 className="text-lg font-semibold">{title}</h3>
        {description ? <p className="text-sm text-muted-foreground">{description}</p> : null}
      </div>
      {action}
    </div>
  );
}
