import { cn } from "../../lib/cn";
import type { InputHTMLAttributes } from "react";

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, "type"> & {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  unit?: string;
};

export default function VerticalSlider({
  label,
  min,
  max,
  step = 1,
  value,
  onChange,
  unit,
  className,
  ...props
}: Props) {
  return (
    <div className={cn("flex flex-col items-center gap-2", className)}>
      <label className="text-sm font-medium text-white/90 dark:text-slate-100 mb-2">
        {label}
      </label>
      <div className="relative flex flex-col items-center">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={onChange}
          className="h-40 w-2 appearance-none rounded-lg bg-white/30 dark:bg-slate-900/30 outline-none transition-all [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-6 [&::-webkit-slider-thumb]:w-6 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-blue-500 [&::-webkit-slider-thumb]:shadow-lg [&::-webkit-slider-thumb]:border-2 [&::-webkit-slider-thumb]:border-white [&::-webkit-slider-thumb]:transition-all"
          style={{ writingMode: "vertical-lr", WebkitAppearance: "slider-vertical" }}
          {...props}
        />
        <div className="absolute -bottom-8 flex flex-col items-center">
          <span className="text-lg font-semibold text-white dark:text-slate-50">
            {value}
            {unit ? (
              <span className="ml-1 text-base font-normal">{unit}</span>
            ) : null}
          </span>
        </div>
      </div>
    </div>
  );
}
