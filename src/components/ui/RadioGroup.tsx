import { cn } from "../../lib/cn";
import type { ReactNode } from "react";

interface Option {
  label: ReactNode;
  value: string;
}

interface Props {
  label: string;
  name: string;
  options: Option[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function RadioGroup({
  label,
  name,
  options,
  value,
  onChange,
  className,
}: Props) {
  return (
    <div className={cn("space-y-2", className)}>
      <div className="block text-sm font-medium text-white/90 dark:text-slate-100 mb-1">
        {label}
      </div>
      <div className="flex gap-4">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              "flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 cursor-pointer transition ring-1 ring-white/20 hover:ring-blue-400/40 dark:bg-slate-950/30 dark:ring-white/10",
              value === opt.value &&
                "ring-2 ring-blue-500/40 bg-white/40 dark:bg-slate-900/40",
            )}
          >
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={() => onChange(opt.value)}
              className="accent-blue-500"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
