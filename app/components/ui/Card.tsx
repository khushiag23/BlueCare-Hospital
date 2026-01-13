import type { ReactNode } from "react";
import { cn } from "@/app/lib/utils";

type CardProps = {
  className?: string;
  children: ReactNode;
};

export function Card({ className, children }: CardProps) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-slate-200 bg-white shadow-card",
        className
      )}
    >
      {children}
    </section>
  );
}

type CardHeaderProps = {
  className?: string;
  children: ReactNode;
};

export function CardHeader({ className, children }: CardHeaderProps) {
  return <div className={cn("px-5 pt-5", className)}>{children}</div>;
}

type CardBodyProps = {
  className?: string;
  children: ReactNode;
};

export function CardBody({ className, children }: CardBodyProps) {
  return <div className={cn("px-5 pb-5", className)}>{children}</div>;
}

type CardTitleProps = {
  className?: string;
  children: ReactNode;
};

export function CardTitle({ className, children }: CardTitleProps) {
  return (
    <h3 className={cn("text-sm font-semibold text-slate-900", className)}>
      {children}
    </h3>
  );
}
