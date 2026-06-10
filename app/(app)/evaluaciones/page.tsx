"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FilterPill } from "@/components/ui/Misc";
import { IconButton } from "@/components/layout/DashboardShell";
import { Icon } from "@/components/ui/Icon";
import { candidatos, empresas, Candidato } from "@/lib/data";

const estados = ["Todos", "Agendado", "Pendiente", "En revisión", "Finalizado", "Observado"];

export default function EvaluacionesPage() {
  const router = useRouter();
  const [estado, setEstado] = useState("Todos");
  const [empresa, setEmpresa] = useState("Todas");
  const [q, setQ] = useState("");

  const data = candidatos.filter((c) =>
    (estado === "Todos" || c.estado === estado) &&
    (empresa === "Todas" || c.empresa === empresa) &&
    (q === "" || c.nombre.toLowerCase().includes(q.toLowerCase()))
  );

  const cols: Column<Candidato>[] = [
    { key: "nombre", header: "Nombre", render: (r) => (
      <div>
        <p className="font-medium text-slate-800">{r.nombre}</p>
        <p className="text-xs text-slate-400">{r.rut}</p>
      </div>
    ) },
    { key: "empresa", header: "Empresa", render: (r) => <span className="text-slate-500">{r.empresa}</span> },
    { key: "cargo", header: "Cargo postulado" },
    { key: "psicologo", header: "Psicólogo", render: (r) => <span className="text-slate-500">{r.psicologo}</span> },
    { key: "fecha", header: "Entrevista", render: (r) => `${r.fecha} · ${r.hora}` },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
    { key: "acciones", header: "", render: (r) => (
      <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
        <IconButton icon="eye" label="Ver detalle" tone="primary" onClick={() => router.push(`/evaluaciones/${r.id}`)} />
      </div>
    ) },
  ];

  return (
    <div>
      <PageHeader
        title="Evaluaciones Psicolaborales"
        subtitle="Gestión completa de procesos de evaluación de candidatos"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Evaluaciones" }]}
        actions={<Link href="/evaluaciones/nueva" className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Nueva evaluación</Link>}
      />

      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {estados.map((e) => (
            <FilterPill key={e} active={estado === e} onClick={() => setEstado(e)}>{e}</FilterPill>
          ))}
        </div>
        <div className="flex gap-3">
          <select value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="input max-w-[220px]">
            <option>Todas</option>
            {empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}
          </select>
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar candidato…" className="input pl-9" />
          </div>
        </div>
      </div>

      <DataTable columns={cols} data={data} onRowClick={(r) => router.push(`/evaluaciones/${r.id}`)} />
      <p className="mt-3 text-sm text-slate-400">{data.length} evaluaciones encontradas</p>
    </div>
  );
}
