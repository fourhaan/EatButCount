import { cn } from "../../lib/cn";
import type { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
};

export default function DateInput({ label, className, ...props }: Props) {
  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-white/90 dark:text-slate-100">
        {label}
      </label>
      <input
        type="date"
        className={cn(
          "w-full rounded-xl bg-white/30 px-4 py-3 text-sm text-slate-900 ring-1 ring-white/20 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500/30 dark:bg-slate-950/30 dark:text-slate-50 dark:ring-white/10",
          className,
        )}
        {...props}
      />
    </div>
  );
}
