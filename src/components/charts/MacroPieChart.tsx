import { useMemo } from "react";

export type Macro = {
  label: string;
  grams: number;
  className: string; // Tailwind fill-*
};

type Props = {
  macros: Macro[];
  size?: number;
};

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const angleRad = ((angleDeg - 90) * Math.PI) / 180;
  return {
    x: cx + r * Math.cos(angleRad),
    y: cy + r * Math.sin(angleRad),
  };
}

function arcPath(
  cx: number,
  cy: number,
  r: number,
  startAngle: number,
  endAngle: number,
) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

  return [
    `M ${cx} ${cy}`,
    `L ${start.x} ${start.y}`,
    `A ${r} ${r} 0 ${largeArcFlag} 0 ${end.x} ${end.y}`,
    "Z",
  ].join(" ");
}

export default function MacroPieChart({ macros, size = 220 }: Props) {
  const { total, slices } = useMemo(() => {
    const safe = macros
      .filter((m) => Number.isFinite(m.grams) && m.grams > 0)
      .map((m) => ({ ...m, grams: Number(m.grams) }));

    const total = safe.reduce((sum, m) => sum + m.grams, 0);

    let angle = 0;
    const slices = safe.map((m) => {
      const sweep = total === 0 ? 0 : (m.grams / total) * 360;
      const startAngle = angle;
      const endAngle = angle + sweep;
      angle = endAngle;
      return { ...m, startAngle, endAngle };
    });

    return { total, slices };
  }, [macros]);

  const r = size / 2;
  const cx = r;
  const cy = r;

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            className="fill-slate-200/70 dark:fill-white/10"
          />
          {slices.map((s) => (
            <path
              key={s.label}
              d={arcPath(cx, cy, r, s.startAngle, s.endAngle)}
              className={s.className}
            />
          ))}
          <circle
            cx={cx}
            cy={cy}
            r={r * 0.62}
            className="fill-white/80 dark:fill-slate-950/60"
          />
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500 dark:text-slate-400">
            Total
          </p>
          <p className="text-2xl font-semibold tracking-tight text-slate-900 dark:text-slate-50">
            {Math.round(total)}g
          </p>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-3">
        {slices.map((s) => (
          <div
            key={s.label}
            className="flex items-center justify-between rounded-xl bg-white/50 px-3 py-2 ring-1 ring-slate-200 dark:bg-slate-950/30 dark:ring-white/10"
          >
            <div className="flex items-center gap-2">
              <span
                className={`h-2.5 w-2.5 rounded-full ${s.className.replace("fill-", "bg-")}`}
              />
              <span className="text-sm font-medium text-slate-700 dark:text-slate-200">
                {s.label}
              </span>
            </div>
            <span className="text-sm font-semibold text-slate-900 dark:text-slate-50">
              {s.grams}g
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
