import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type BadgeVariant = "confirmed" | "pending" | "cancelled";

const variantClasses: Record<BadgeVariant, string> = {
  confirmed:
    "bg-emerald-50 text-emerald-700 ring-1 ring-inset ring-emerald-200",
  pending: "bg-amber-50 text-amber-800 ring-1 ring-inset ring-amber-200",
  cancelled: "bg-rose-50 text-rose-700 ring-1 ring-inset ring-rose-200",
};

type BadgeProps = {
  variant: BadgeVariant;
  className?: string;
  children: ReactNode;
};

export function Badge({ variant, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium",
        variantClasses[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
