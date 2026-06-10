"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { empresas, Empresa } from "@/lib/data";

export default function EmpresasPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [nueva, setNueva] = useState(false);

  const cols: Column<Empresa>[] = [
    { key: "nombre", header: "Empresa", render: (r) => (
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Icon name="building" className="h-4 w-4" /></span>
        <div><p className="font-medium text-slate-800">{r.nombre}</p><p className="text-xs text-slate-400">{r.rut}</p></div>
      </div>
    ) },
    { key: "rubro", header: "Rubro" },
    { key: "contacto", header: "Contacto principal", render: (r) => <div><p className="text-slate-700">{r.contacto}</p><p className="text-xs text-slate-400">{r.email}</p></div> },
    { key: "evaluaciones", header: "Evaluaciones", render: (r) => <span className="font-semibold text-slate-800">{r.evaluaciones}</span> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "ultimaActividad", header: "Última actividad", render: (r) => <span className="text-slate-500">{r.ultimaActividad}</span> },
  ];

  return (
    <div>
      <PageHeader
        title="Empresas Clientes"
        subtitle="Cartera de empresas y su actividad"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Empresas" }]}
        actions={<button onClick={() => setNueva(true)} className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Nueva empresa</button>}
      />
      <DataTable columns={cols} data={empresas} onRowClick={(r) => router.push(`/empresas/${r.id}`)} />

      <Modal open={nueva} onClose={() => setNueva(false)} title="Nueva empresa cliente"
        footer={<>
          <button onClick={() => setNueva(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Empresa creada", description: "Se agregó a la cartera de clientes." }); setNueva(false); }} className="btn-primary">Crear empresa</button>
        </>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Razón social</label><input className="input" /></div>
          <div><label className="label">RUT</label><input className="input" placeholder="76.000.000-0" /></div>
          <div><label className="label">Rubro</label><input className="input" placeholder="Minería" /></div>
          <div><label className="label">Ciudad</label><input className="input" /></div>
          <div><label className="label">Contacto principal</label><input className="input" /></div>
          <div><label className="label">Email</label><input type="email" className="input" /></div>
        </div>
      </Modal>
    </div>
  );
}
