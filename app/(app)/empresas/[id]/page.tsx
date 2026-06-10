"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, MiniStat } from "@/components/ui/Misc";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findEmpresa, candidatos, clp, Candidato } from "@/lib/data";

export default function EmpresaDetallePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const e = findEmpresa(id);
  const [addUser, setAddUser] = useState(false);
  if (!e) return <div className="card p-8 text-center text-slate-500">Empresa no encontrada.</div>;

  const cands = candidatos.filter((c) => c.empresaId === e.id);
  const cols: Column<Candidato>[] = [
    { key: "nombre", header: "Candidato", render: (r) => <span className="font-medium text-slate-800">{r.nombre}</span> },
    { key: "cargo", header: "Cargo" },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "resultado", header: "Resultado", render: (r) => <StatusBadge status={r.resultado} /> },
  ];

  return (
    <div>
      <PageHeader
        title={e.nombre}
        subtitle={`${e.rubro} · ${e.ciudad}`}
        breadcrumb={[{ label: "Empresas", href: "/empresas" }, { label: e.nombre }]}
        actions={
          <>
            <Link href="/portal" className="btn-ghost"><Icon name="portal" className="h-4 w-4" /> Ver portal empresa</Link>
            <Link href="/evaluaciones/nueva" className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Crear evaluación</Link>
          </>
        }
      />

      <div className="mb-5 grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MiniStat icon="clipboard" label="Evaluaciones" value={String(e.evaluaciones)} />
        <MiniStat icon="users" label="Candidatos" value={String(cands.length)} />
        <MiniStat icon="file" label="Informes descargados" value="38" />
        <MiniStat icon="chart" label="Factura mensual" value={clp(e.facturaMensual)} />
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Candidatos evaluados">
            <DataTable columns={cols} data={cands} onRowClick={(r) => router.push(`/candidatos/${r.id}`)} />
          </SectionCard>

          <SectionCard title="Historial de servicios">
            <div className="space-y-2.5">
              {[["Evaluaciones psicolaborales", "Activo", "Mensual"], ["Capacitación liderazgo", "Finalizado", "Mayo 2026"], ["Oximetrías en faena", "Activo", "Trimestral"]].map(([s, st, p]) => (
                <div key={s} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
                  <div><p className="text-sm font-medium text-slate-800">{s}</p><p className="text-xs text-slate-400">{p}</p></div>
                  <StatusBadge status={st} />
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Datos comerciales">
            <div className="space-y-3 text-sm">
              {[["RUT", e.rut], ["Rubro", e.rubro], ["Ciudad", e.ciudad], ["Contacto", e.contacto], ["Email", e.email], ["Teléfono", e.telefono]].map(([k, v]) => (
                <div key={k} className="flex justify-between"><span className="text-slate-400">{k}</span><span className="font-medium text-slate-700">{v}</span></div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Usuarios asociados">
            <div className="space-y-2.5">
              {[e.contacto, "Usuario RR.HH."].map((u) => (
                <div key={u} className="flex items-center gap-3">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">{u.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
                  <span className="text-sm text-slate-700">{u}</span>
                </div>
              ))}
            </div>
            <button onClick={() => setAddUser(true)} className="btn-ghost mt-4 w-full"><Icon name="plus" className="h-4 w-4" /> Agregar usuario</button>
          </SectionCard>

          <SectionCard title="Acciones">
            <div className="space-y-2.5">
              <button onClick={() => toast({ title: "Empresa editada" })} className="btn-ghost w-full justify-start"><Icon name="edit" className="h-4 w-4" /> Editar empresa</button>
              <Link href="/portal" className="btn-soft w-full justify-start"><Icon name="portal" className="h-4 w-4" /> Ver portal empresa</Link>
            </div>
          </SectionCard>
        </div>
      </div>

      <Modal open={addUser} onClose={() => setAddUser(false)} title="Agregar usuario"
        footer={<>
          <button onClick={() => setAddUser(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Usuario agregado", description: "Se enviaron las credenciales por correo." }); setAddUser(false); }} className="btn-primary">Agregar</button>
        </>}>
        <div className="space-y-4">
          <div><label className="label">Nombre</label><input className="input" /></div>
          <div><label className="label">Email</label><input type="email" className="input" /></div>
          <div><label className="label">Rol</label><select className="input"><option>Supervisor empresa</option><option>Empresa cliente</option></select></div>
        </div>
      </Modal>
    </div>
  );
}
