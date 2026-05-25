import { Loader2 } from "lucide-react";
import { cn } from "@repo/shared";

export interface LoadingSpinnerProps {
  className?: string;
  size?: number;
  label?: string;
}

/** Animated loading indicator. */
export function LoadingSpinner({ className, size = 24, label = "Loading" }: LoadingSpinnerProps) {
  return (
    <span role="status" aria-label={label} className="inline-flex">
      <Loader2 className={cn("animate-spin text-muted-foreground", className)} size={size} />
    </span>
  );
}
