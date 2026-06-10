"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiCard";
import { SectionCard, Timeline } from "@/components/ui/Misc";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { BarChart, DonutChart } from "@/components/ui/Charts";
import { Icon, IconName } from "@/components/ui/Icon";
import {
  kpisDashboard, evaluacionesPorMes, resultadosDistribucion,
  candidatos, informes, actividad, Candidato, Informe,
} from "@/lib/data";

export default function DashboardPage() {
  const router = useRouter();
  const proximas = candidatos.filter((c) => ["Agendado", "Pendiente"].includes(c.estado)).slice(0, 5);
  const pendientes = informes.filter((i) => ["En revisión", "Borrador"].includes(i.estado));

  const colsEval: Column<Candidato>[] = [
    { key: "nombre", header: "Candidato", render: (r) => <span className="font-medium text-slate-800">{r.nombre}</span> },
    { key: "empresa", header: "Empresa", render: (r) => <span className="text-slate-500">{r.empresa}</span> },
    { key: "fecha", header: "Fecha", render: (r) => `${r.fecha} · ${r.hora}` },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
  ];

  const colsInf: Column<Informe>[] = [
    { key: "candidato", header: "Candidato", render: (r) => <span className="font-medium text-slate-800">{r.candidato}</span> },
    { key: "psicologo", header: "Psicólogo", render: (r) => <span className="text-slate-500">{r.psicologo}</span> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Resumen general de la operación · Centro Digital de Salud Ocupacional"
        actions={
          <>
            <Link href="/empresas" className="btn-ghost"><Icon name="building" className="h-4 w-4" /> Ver empresas</Link>
            <Link href="/informes" className="btn-ghost"><Icon name="file" className="h-4 w-4" /> Ver informes</Link>
            <Link href="/evaluaciones/nueva" className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Nueva evaluación</Link>
          </>
        }
      />

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {kpisDashboard.map((k) => (
          <KpiCard key={k.label} label={k.label} value={k.valor} delta={k.delta} tone={k.tono} icon={k.icon as IconName} />
        ))}
      </div>

      {/* Gráficos */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <SectionCard title="Evaluaciones por mes" className="lg:col-span-2"
          action={<span className="text-xs font-medium text-emerald-600">+18% vs. semestre anterior</span>}>
          <BarChart data={evaluacionesPorMes} />
        </SectionCard>
        <SectionCard title="Resultados de evaluación">
          <DonutChart data={resultadosDistribucion} />
        </SectionCard>
      </div>

      {/* Tablas + actividad */}
      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-800">Próximas evaluaciones</h3>
              <Link href="/evaluaciones" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Ver todas →</Link>
            </div>
            <DataTable columns={colsEval} data={proximas} onRowClick={(r) => router.push(`/evaluaciones/${r.id}`)} />
          </div>
          <div>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-base font-semibold text-slate-800">Informes pendientes de aprobación</h3>
              <Link href="/informes" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Ver todos →</Link>
            </div>
            <DataTable columns={colsInf} data={pendientes} onRowClick={(r) => router.push(`/informes/${r.id}`)} />
          </div>
        </div>

        <SectionCard title="Actividad reciente">
          <Timeline items={actividad.map((a) => ({ titulo: a.texto, detalle: a.detalle, tiempo: a.tiempo, tono: a.tipo }))} />
        </SectionCard>
      </div>
    </div>
  );
}
