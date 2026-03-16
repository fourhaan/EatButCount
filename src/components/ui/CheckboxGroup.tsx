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
  values: string[];
  onChange: (values: string[]) => void;
  className?: string;
}

export default function CheckboxGroup({
  label,
  name,
  options,
  values,
  onChange,
  className,
}: Props) {
  function handleChange(val: string) {
    if (values.includes(val)) {
      onChange(values.filter((v) => v !== val));
    } else {
      onChange([...values, val]);
    }
  }

  return (
    <div className={cn("space-y-2", className)}>
      <div className="block text-sm font-medium text-white/90 dark:text-slate-100 mb-1">
        {label}
      </div>
      <div className="flex flex-wrap gap-3">
        {options.map((opt) => (
          <label
            key={opt.value}
            className={cn(
              "flex items-center gap-2 rounded-xl bg-white/20 px-4 py-2 cursor-pointer transition ring-1 ring-white/20 hover:ring-blue-400/40 dark:bg-slate-950/30 dark:ring-white/10",
              values.includes(opt.value) &&
                "ring-2 ring-blue-500/40 bg-white/40 dark:bg-slate-900/40",
            )}
          >
            <input
              type="checkbox"
              name={name}
              value={opt.value}
              checked={values.includes(opt.value)}
              onChange={() => handleChange(opt.value)}
              className="accent-blue-500"
            />
            <span>{opt.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}
