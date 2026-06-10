import React from "react";
import { Icon, IconName } from "./Icon";

// Stepper horizontal
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <div className="flex items-center">
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        return (
          <React.Fragment key={s}>
            <div className="flex flex-col items-center gap-2">
              <div
                className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-semibold transition ${
                  done
                    ? "bg-brand-600 text-white"
                    : active
                    ? "bg-brand-100 text-brand-700 ring-2 ring-brand-500"
                    : "bg-slate-100 text-slate-400"
                }`}
              >
                {done ? <Icon name="check" className="h-4 w-4" /> : i + 1}
              </div>
              <span className={`text-xs font-medium ${active ? "text-slate-800" : "text-slate-400"}`}>{s}</span>
            </div>
            {i < steps.length - 1 && (
              <div className={`mx-2 h-0.5 flex-1 rounded ${done ? "bg-brand-600" : "bg-slate-200"}`} />
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

// Timeline vertical
export function Timeline({
  items,
}: {
  items: { titulo: string; detalle?: string; tiempo: string; tono?: string }[];
}) {
  const tonos: Record<string, string> = {
    aprobado: "bg-emerald-500",
    agenda: "bg-brand-500",
    test: "bg-cyanx-500",
    venta: "bg-amber-500",
    marketplace: "bg-violetx-500",
  };
  return (
    <div className="space-y-1">
      {items.map((it, i) => (
        <div key={i} className="flex gap-4">
          <div className="flex flex-col items-center">
            <span className={`mt-1.5 h-2.5 w-2.5 rounded-full ${tonos[it.tono ?? ""] ?? "bg-slate-300"}`} />
            {i < items.length - 1 && <span className="my-1 w-px flex-1 bg-slate-200" />}
          </div>
          <div className="pb-5">
            <p className="text-sm font-medium text-slate-800">{it.titulo}</p>
            {it.detalle && <p className="text-[13px] text-slate-500">{it.detalle}</p>}
            <p className="mt-0.5 text-xs text-slate-400">{it.tiempo}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

// Tarjeta de sección con header
export function SectionCard({
  title,
  action,
  children,
  className = "",
}: {
  title?: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`card p-5 ${className}`}>
      {(title || action) && (
        <div className="mb-4 flex items-center justify-between">
          {title && <h3 className="text-base font-semibold text-slate-800">{title}</h3>}
          {action}
        </div>
      )}
      {children}
    </div>
  );
}

// Campo de formulario
export function Field({
  label,
  children,
  hint,
}: {
  label: string;
  children: React.ReactNode;
  hint?: string;
}) {
  return (
    <div>
      <label className="label">{label}</label>
      {children}
      {hint && <p className="mt-1 text-xs text-slate-400">{hint}</p>}
    </div>
  );
}

// Pill / filtro
export function FilterPill({
  active,
  onClick,
  children,
}: {
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-3.5 py-1.5 text-sm font-medium transition ${
        active
          ? "bg-brand-600 text-white shadow-sm"
          : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
      }`}
    >
      {children}
    </button>
  );
}

// Mini stat
export function MiniStat({ icon, label, value }: { icon: IconName; label: string; value: string }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
        <Icon name={icon} className="h-4.5 w-4.5" />
      </div>
      <div>
        <p className="text-lg font-bold text-slate-800">{value}</p>
        <p className="text-xs text-slate-500">{label}</p>
      </div>
    </div>
  );
}
