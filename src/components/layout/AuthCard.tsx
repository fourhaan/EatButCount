import type { PropsWithChildren, ReactNode } from "react";
import { Card, CardBody } from "../ui/Card";

type Props = PropsWithChildren<{
  title: string;
  subtitle?: string;
  footer?: ReactNode;
}>;

export default function AuthCard({ title, subtitle, footer, children }: Props) {
  return (
    <Card className="w-full max-w-md bg-white/20 ring-white/20 dark:bg-slate-900/40">
      <div className="p-6 pb-0">
        <h1 className="text-xl font-semibold tracking-tight text-white">
          {title}
        </h1>
        {subtitle ? (
          <p className="mt-1 text-sm text-white/80">{subtitle}</p>
        ) : null}
      </div>
      <CardBody className="space-y-4">
        {children}
        {footer ? (
          <div className="pt-2 text-sm text-white/80">{footer}</div>
        ) : null}
      </CardBody>
    </Card>
  );
}
