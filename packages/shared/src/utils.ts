import { type ClassValue, clsx } from "clsx";
import { format } from "date-fns";
import { twMerge } from "tailwind-merge";

/** Merges Tailwind classes, correctly resolving conflicts. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Formats a date using a date-fns pattern (defaults to dd.MM.yyyy). */
export function formatDate(date: Date | string | number, pattern = "dd.MM.yyyy"): string {
  const value = date instanceof Date ? date : new Date(date);
  return format(value, pattern);
}

/** Formats an amount as currency via Intl.NumberFormat. */
export function formatCurrency(amount: number, currency = "USD", locale = "en-US"): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
  }).format(amount);
}
