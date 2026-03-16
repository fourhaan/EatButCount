import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Props = PropsWithChildren<{
  topRight?: ReactNode;
  className?: string;
}>;

export default function AuthLayout({ topRight, className, children }: Props) {
  return (
    <div
      className={cn(
        "min-h-screen text-slate-900 dark:text-slate-50",
        className,
      )}
    >
      <div className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600 via-indigo-600 to-sky-500 dark:from-slate-950 dark:via-slate-950 dark:to-slate-900" />
        <div className="absolute -top-24 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/20 blur-3xl" />
        <div className="absolute -bottom-24 left-10 h-72 w-72 rounded-full bg-white/15 blur-3xl" />

        <div className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col px-4 py-6 sm:px-6">
          <div className="flex items-center justify-between">
            <div className="text-sm font-semibold tracking-tight text-white/90">
              EatButCount
            </div>
            {topRight}
          </div>

          <div className="flex flex-1 items-center justify-center py-10">
            {children}
          </div>

          <div className="pb-2 text-center text-xs text-white/70">
            Built with love by Farhaan for Gym & Nutrition ❤️
          </div>
        </div>
      </div>
    </div>
  );
}
