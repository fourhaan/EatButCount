import type { PropsWithChildren } from "react";
import { cn } from "../../lib/cn";

type Props = PropsWithChildren<{ className?: string }>;

type HeaderProps = PropsWithChildren<{
  className?: string;
  title?: string;
  subtitle?: string;
}>;

export function Card({ className, children }: Props) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white/70 backdrop-blur-xl ring-1 ring-slate-200 shadow-sm dark:bg-slate-900/50 dark:ring-white/10",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  className,
  title,
  subtitle,
  children,
}: HeaderProps) {
  return (
    <div className={cn("p-6 pb-0", className)}>
      {title ? (
        <h2 className="text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-50">
          {title}
        </h2>
      ) : null}
      {subtitle ? (
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
          {subtitle}
        </p>
      ) : null}
      {children}
    </div>
  );
}

export function CardBody({ className, children }: Props) {
  return <div className={cn("p-6", className)}>{children}</div>;
}
