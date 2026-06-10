import React from "react";
import { Icon, IconName } from "./Icon";

const tones: Record<string, { bg: string; text: string }> = {
  brand: { bg: "bg-brand-50", text: "text-brand-600" },
  cyan: { bg: "bg-cyanx-500/10", text: "text-cyanx-600" },
  violet: { bg: "bg-violetx-400/10", text: "text-violetx-600" },
  emerald: { bg: "bg-emerald-50", text: "text-emerald-600" },
  amber: { bg: "bg-amber-50", text: "text-amber-600" },
  rose: { bg: "bg-rose-50", text: "text-rose-600" },
};

export function KpiCard({
  label,
  value,
  delta,
  tone = "brand",
  icon,
}: {
  label: string;
  value: string;
  delta?: string;
  tone?: string;
  icon?: IconName;
}) {
  const t = tones[tone] ?? tones.brand;
  const positive = delta?.startsWith("+");
  return (
    <div className="card p-5 transition hover:shadow-soft">
      <div className="flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${t.bg} ${t.text}`}>
          <Icon name={icon ?? "chart"} className="h-5 w-5" />
        </div>
        {delta && (
          <span
            className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
              positive ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
            }`}
          >
            {delta}
          </span>
        )}
      </div>
      <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-sm text-slate-500">{label}</p>
    </div>
  );
}
