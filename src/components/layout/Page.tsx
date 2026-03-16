import type { PropsWithChildren, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Props = PropsWithChildren<{
  title?: string;
  right?: ReactNode;
  className?: string;
}>;

export default function Page({ title, right, className, children }: Props) {
  return (
    <div className={cn("min-h-screen", className)}>
      <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6">
        {title ? (
          <div className="mb-6 flex items-start justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
                EatButCount
              </p>
              <h2 className="mt-1 text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
                {title}
              </h2>
            </div>
            {right ? <div className="shrink-0">{right}</div> : null}
          </div>
        ) : null}

        {children}
      </div>
    </div>
  );
}
