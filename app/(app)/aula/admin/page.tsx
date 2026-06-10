"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/Misc";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { ProgressBar } from "@/components/ui/Charts";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { cursos } from "@/lib/data";

interface Alumno { id: string; nombre: string; curso: string; avance: number; estado: string; }
const alumnos: Alumno[] = [
  { id: "al1", nombre: "Tomás Espinoza", curso: "Primeros Auxilios Psicológicos", avance: 100, estado: "Finalizado" },
  { id: "al2", nombre: "Paula Méndez", curso: "Herramientas de Liderazgo", avance: 65, estado: "En revisión" },
  { id: "al3", nombre: "Diego Carvajal", curso: "Gestión de Personas", avance: 30, estado: "Pendiente" },
  { id: "al4", nombre: "Carolina Ríos", curso: "Prevención de Riesgos Psicosociales", avance: 80, estado: "En revisión" },
];

export default function AulaAdminPage() {
  const { toast } = useToast();
  const [carga, setCarga] = useState(false);

  const cols: Column<Alumno>[] = [
    { key: "nombre", header: "Alumno", render: (r) => <span className="font-medium text-slate-800">{r.nombre}</span> },
    { key: "curso", header: "Curso", render: (r) => <span className="text-slate-500">{r.curso}</span> },
    { key: "avance", header: "Avance", render: (r) => <div className="flex items-center gap-2"><div className="w-24"><ProgressBar value={r.avance} /></div><span className="text-xs font-semibold text-slate-600">{r.avance}%</span></div> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
    { key: "acciones", header: "", render: (r) => (
      <div className="flex justify-end" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => toast({ title: "Credenciales enviadas", description: r.nombre })} className="text-xs font-semibold text-brand-600 hover:text-brand-700">Enviar credenciales</button>
      </div>
    ) },
  ];

  return (
    <div>
      <PageHeader
        title="Administración del Aula"
        subtitle="Gestión de cursos, alumnos y certificados"
        breadcrumb={[{ label: "Aula Virtual", href: "/aula" }, { label: "Administración" }]}
        actions={
          <>
            <button onClick={() => setCarga(true)} className="btn-ghost"><Icon name="layers" className="h-4 w-4" /> Carga masiva (Excel)</button>
            <button onClick={() => toast({ title: "Certificados emitidos", description: "Se emitieron los certificados pendientes." })} className="btn-primary"><Icon name="trophy" className="h-4 w-4" /> Emitir certificados</button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <SectionCard title="Cursos activos">
          <div className="space-y-2.5">
            {cursos.map((c) => (
              <div key={c.id} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                <div><p className="text-sm font-medium text-slate-800">{c.nombre}</p><p className="text-xs text-slate-400">{c.cupos - c.cuposDisponibles} inscritos</p></div>
                <button onClick={() => toast({ title: "Curso", description: c.nombre, tone: "info" })} className="text-slate-400 hover:text-slate-600"><Icon name="edit" className="h-4 w-4" /></button>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Gestión de alumnos" className="lg:col-span-2">
          <DataTable columns={cols} data={alumnos} />
        </SectionCard>
      </div>

      <Modal open={carga} onClose={() => setCarga(false)} title="Carga masiva de alumnos"
        footer={<>
          <button onClick={() => setCarga(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Alumnos importados", description: "32 alumnos cargados desde Excel." }); setCarga(false); }} className="btn-primary">Importar</button>
        </>}>
        <div className="rounded-xl border-2 border-dashed border-slate-200 p-8 text-center">
          <Icon name="layers" className="mx-auto h-10 w-10 text-slate-300" />
          <p className="mt-3 text-sm font-medium text-slate-600">Arrastra tu archivo Excel aquí</p>
          <p className="text-xs text-slate-400">o haz clic para seleccionar (.xlsx)</p>
          <button className="btn-ghost mt-4">Seleccionar archivo</button>
        </div>
        <p className="mt-3 text-xs text-slate-400">El archivo debe incluir: nombre, email, RUT y curso a asignar. Las credenciales se enviarán automáticamente.</p>
      </Modal>
    </div>
  );
}
