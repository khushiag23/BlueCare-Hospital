import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type TableContainerProps = {
  className?: string;
  children: ReactNode;
};

export function TableContainer({ className, children }: TableContainerProps) {
  return (
    <div
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-card",
        className
      )}
    >
      {children}
    </div>
  );
}

type TableProps = {
  className?: string;
  children: ReactNode;
};

export function Table({ className, children }: TableProps) {
  return (
    <table className={cn("min-w-full text-sm", className)}>{children}</table>
  );
}
