"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FilterPill } from "@/components/ui/Misc";
import { IconButton } from "@/components/layout/DashboardShell";
import { informes, Informe } from "@/lib/data";

const estados = ["Todos", "Borrador", "En revisión", "Aprobado", "Enviado"];

export default function InformesPage() {
  const router = useRouter();
  const [estado, setEstado] = useState("Todos");
  const data = informes.filter((i) => estado === "Todos" || i.estado === estado);

  const cols: Column<Informe>[] = [
    { key: "candidato", header: "Candidato", render: (r) => <span className="font-medium text-slate-800">{r.candidato}</span> },
    { key: "empresa", header: "Empresa", render: (r) => <span className="text-slate-500">{r.empresa}</span> },
    { key: "cargo", header: "Cargo" },
    { key: "psicologo", header: "Psicólogo", render: (r) => <span className="text-slate-500">{r.psicologo}</span> },
    { key: "fecha", header: "Fecha" },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
    { key: "acciones", header: "", render: (r) => (
      <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
        <IconButton icon="edit" label="Editar" tone="primary" onClick={() => router.push(`/informes/${r.id}`)} />
      </div>
    ) },
  ];

  return (
    <div>
      <PageHeader title="Informes" subtitle="Gestión y aprobación de informes psicolaborales" breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Informes" }]} />
      <div className="mb-5 flex flex-wrap gap-2">
        {estados.map((e) => <FilterPill key={e} active={estado === e} onClick={() => setEstado(e)}>{e}</FilterPill>)}
      </div>
      <DataTable columns={cols} data={data} onRowClick={(r) => router.push(`/informes/${r.id}`)} />
    </div>
  );
}
