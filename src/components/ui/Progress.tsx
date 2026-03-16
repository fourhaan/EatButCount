import { cn } from "../../lib/cn";

type Props = {
  value: number; // 0..100
  className?: string;
};

export default function Progress({ value, className }: Props) {
  const clamped = Math.min(100, Math.max(0, value));
  return (
    <div
      className={cn(
        "h-2 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-white/10",
        className,
      )}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={clamped}
    >
      <div
        className="h-full rounded-full bg-blue-600 dark:bg-blue-500"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
