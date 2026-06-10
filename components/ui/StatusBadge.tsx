import React from "react";

const map: Record<string, string> = {
  Pendiente: "bg-slate-100 text-slate-600 ring-slate-200",
  Agendado: "bg-brand-50 text-brand-700 ring-brand-200",
  "En revisión": "bg-amber-50 text-amber-700 ring-amber-200",
  Aprobado: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Finalizado: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Observado: "bg-rose-50 text-rose-700 ring-rose-200",
  Borrador: "bg-slate-100 text-slate-600 ring-slate-200",
  Enviado: "bg-violetx-400/10 text-violetx-600 ring-violetx-400/30",
  Activa: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Activo: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  Inactiva: "bg-slate-100 text-slate-500 ring-slate-200",
  Inactivo: "bg-slate-100 text-slate-500 ring-slate-200",
  Prospecto: "bg-cyanx-500/10 text-cyanx-600 ring-cyanx-500/30",
  Ausente: "bg-amber-50 text-amber-700 ring-amber-200",
  Vacaciones: "bg-violetx-400/10 text-violetx-600 ring-violetx-400/30",
  Recomendable: "bg-emerald-50 text-emerald-700 ring-emerald-200",
  "Recomendable con observaciones": "bg-amber-50 text-amber-700 ring-amber-200",
  "No recomendable": "bg-rose-50 text-rose-700 ring-rose-200",
  "—": "bg-slate-100 text-slate-400 ring-slate-200",
};

export function StatusBadge({ status }: { status: string }) {
  const cls = map[status] ?? "bg-slate-100 text-slate-600 ring-slate-200";
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${cls}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {status}
    </span>
  );
}
