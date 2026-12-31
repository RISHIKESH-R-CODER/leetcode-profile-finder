import type { ReactNode } from "react";

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={
        "rounded-2xl border border-slate-700/60 bg-slate-800/50 p-6 shadow-xl shadow-black/10 transition-colors hover:border-slate-600/80 " +
        className
      }
    >
      {children}
    </div>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  return (
    <Card>
      <p className="text-xs font-medium uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-2 text-2xl font-bold text-slate-50">{value}</p>
      {hint && <p className="mt-1 text-xs text-slate-500">{hint}</p>}
    </Card>
  );
}

const LEVELS = {
  Easy: { bar: "bg-emerald-500", text: "text-emerald-400" },
  Medium: { bar: "bg-amber-500", text: "text-amber-400" },
  Hard: { bar: "bg-rose-500", text: "text-rose-400" },
} as const;

export function ProgressBar({
  label,
  solved,
  total,
}: {
  label: keyof typeof LEVELS;
  solved: number | null;
  total: number | null;
}) {
  const colors = LEVELS[label];
  const showBar = solved !== null && total !== null && total > 0;
  const pct = showBar ? Math.min(100, Math.round(((solved ?? 0) / (total ?? 1)) * 100)) : 0;

  return (
    <div>
      <div className="flex justify-between text-sm mb-2">
        <span className={"font-medium " + colors.text}>{label}</span>
        <span className="text-slate-300">
          {solved !== null ? solved.toLocaleString() : "Not available"}
          {total !== null && (
            <span className="text-slate-500">
              {" "}
              / {total.toLocaleString()}
            </span>
          )}
        </span>
      </div>
      <div className="h-2 rounded-full bg-slate-700/60 overflow-hidden">
        {showBar && (
          <div
            className={"h-full rounded-full transition-all duration-700 " + colors.bar}
            style={{ width: pct + "%" }}
          />
        )}
      </div>
      <p className="mt-1 text-right text-xs text-slate-500">{showBar ? pct + "% of all " + label.toLowerCase() + " problems" : ""}</p>
    </div>
  );
}
