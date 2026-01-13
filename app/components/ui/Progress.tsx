import { cn } from "@/app/lib/utils";

type ProgressProps = {
  value: number;
  className?: string;
};

export function Progress({ value, className }: ProgressProps) {
  const clamped = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("h-2 w-full rounded-full bg-slate-100", className)}>
      <div
        className="h-2 rounded-full bg-brand-500"
        style={{ width: `${clamped}%` }}
        aria-hidden="true"
      />
    </div>
  );
}
