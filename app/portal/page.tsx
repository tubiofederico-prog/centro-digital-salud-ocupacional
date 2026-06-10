"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { KpiCard } from "@/components/ui/KpiCard";
import { SectionCard } from "@/components/ui/Misc";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { DonutChart } from "@/components/ui/Charts";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { candidatos, resultadosDistribucion, Candidato } from "@/lib/data";

export default function PortalEmpresaPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [solicitar, setSolicitar] = useState(false);
  const cands = candidatos.filter((c) => c.empresaId === "e1");

  const cols: Column<Candidato>[] = [
    { key: "nombre", header: "Candidato", render: (r) => <span className="font-medium text-slate-800">{r.nombre}</span> },
    { key: "cargo", header: "Cargo" },
    { key: "fecha", header: "Fecha eval." },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
    { key: "acciones", header: "", render: (r) => (
      <div className="flex justify-end gap-1" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => router.push(`/portal/candidato/${r.id}`)} className="rounded-lg p-2 text-brand-600 hover:bg-brand-50" title="Ver"><Icon name="eye" className="h-4 w-4" /></button>
        {r.resultado !== "—" && <button onClick={() => toast({ title: "Informe descargado", description: `${r.nombre}.pdf` })} className="rounded-lg p-2 text-slate-500 hover:bg-slate-100" title="Descargar"><Icon name="download" className="h-4 w-4" /></button>}
      </div>
    ) },
  ];

  return (
    <div>
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bienvenido, Rodrigo</h1>
          <p className="mt-1 text-sm text-slate-500">Resumen de tus procesos de evaluación con el Centro Digital.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => toast({ title: "Mensaje enviado", description: "Tu consultora te responderá pronto.", tone: "info" })} className="btn-ghost"><Icon name="mail" className="h-4 w-4" /> Contactar consultora</button>
          <button onClick={() => setSolicitar(true)} className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Solicitar evaluación</button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Candidatos evaluados" value="184" icon="users" tone="brand" />
        <KpiCard label="Informes disponibles" value="38" icon="file" tone="cyan" />
        <KpiCard label="Evaluaciones pendientes" value="6" icon="clock" tone="amber" />
        <KpiCard label="Recomendables" value="71%" icon="checkCircle" tone="emerald" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <SectionCard title="Candidatos y estado de evaluaciones" className="lg:col-span-2">
          <DataTable columns={cols} data={cands} onRowClick={(r) => router.push(`/portal/candidato/${r.id}`)} />
        </SectionCard>
        <SectionCard title="Resultados por categoría">
          <DonutChart data={resultadosDistribucion} size={150} />
        </SectionCard>
      </div>

      <Modal open={solicitar} onClose={() => setSolicitar(false)} title="Solicitar nueva evaluación"
        footer={<>
          <button onClick={() => setSolicitar(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Solicitud enviada", description: "El Centro Digital coordinará la evaluación." }); setSolicitar(false); }} className="btn-primary">Enviar solicitud</button>
        </>}>
        <div className="space-y-4">
          <div><label className="label">Candidato</label><input className="input" placeholder="Nombre del candidato" /></div>
          <div><label className="label">Cargo</label><input className="input" placeholder="Cargo postulado" /></div>
          <div><label className="label">Email candidato</label><input type="email" className="input" /></div>
          <div><label className="label">Comentarios</label><textarea rows={3} className="input" /></div>
        </div>
      </Modal>
    </div>
  );
}
