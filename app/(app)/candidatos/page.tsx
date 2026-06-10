"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { FilterPill } from "@/components/ui/Misc";
import { Icon } from "@/components/ui/Icon";
import { candidatos, empresas, Candidato } from "@/lib/data";

const resultados = ["Todos", "Recomendable", "Recomendable con observaciones", "No recomendable"];

export default function CandidatosPage() {
  const router = useRouter();
  const [empresa, setEmpresa] = useState("Todas");
  const [resultado, setResultado] = useState("Todos");
  const [q, setQ] = useState("");

  const data = candidatos.filter((c) =>
    (empresa === "Todas" || c.empresa === empresa) &&
    (resultado === "Todos" || c.resultado === resultado) &&
    (q === "" || c.nombre.toLowerCase().includes(q.toLowerCase()) || c.cargo.toLowerCase().includes(q.toLowerCase()))
  );

  const cols: Column<Candidato>[] = [
    { key: "nombre", header: "Candidato", render: (r) => (
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyanx-500 text-xs font-bold text-white">
          {r.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}
        </span>
        <div><p className="font-medium text-slate-800">{r.nombre}</p><p className="text-xs text-slate-400">{r.cargo}</p></div>
      </div>
    ) },
    { key: "empresa", header: "Empresa", render: (r) => <span className="text-slate-500">{r.empresa}</span> },
    { key: "fecha", header: "Fecha eval." },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Candidatos"
        subtitle="Base de candidatos evaluados y su historial"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Candidatos" }]}
      />
      <div className="mb-5 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2">
          {resultados.map((r) => <FilterPill key={r} active={resultado === r} onClick={() => setResultado(r)}>{r}</FilterPill>)}
        </div>
        <div className="flex gap-3">
          <select value={empresa} onChange={(e) => setEmpresa(e.target.value)} className="input max-w-[220px]"><option>Todas</option>{empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}</select>
          <div className="relative">
            <Icon name="search" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Buscar…" className="input pl-9" />
          </div>
        </div>
      </div>
      <DataTable columns={cols} data={data} onRowClick={(r) => router.push(`/candidatos/${r.id}`)} />
    </div>
  );
}
