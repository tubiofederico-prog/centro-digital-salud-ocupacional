"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Timeline } from "@/components/ui/Misc";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findCandidato } from "@/lib/data";

export default function CandidatoPerfilPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const c = findCandidato(id);
  if (!c) return <div className="card p-8 text-center text-slate-500">Candidato no encontrado.</div>;

  return (
    <div>
      <PageHeader title="Perfil del candidato" breadcrumb={[{ label: "Candidatos", href: "/candidatos" }, { label: c.nombre }]} />

      <div className="grid gap-5 lg:grid-cols-3">
        <SectionCard>
          <div className="flex flex-col items-center text-center">
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violetx-500 text-2xl font-bold text-white">
              {c.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </span>
            <h2 className="mt-4 text-lg font-bold text-slate-900">{c.nombre}</h2>
            <p className="text-sm text-slate-500">{c.cargo}</p>
            <div className="mt-3"><StatusBadge status={c.resultado} /></div>
          </div>
          <div className="mt-6 space-y-3 border-t border-slate-100 pt-5 text-sm">
            {[["RUT", c.rut], ["Edad", `${c.edad} años`], ["Email", c.email], ["Teléfono", c.telefono], ["Empresa", c.empresa]].map(([k, v]) => (
              <div key={k} className="flex justify-between"><span className="text-slate-400">{k}</span><span className="font-medium text-slate-700">{v}</span></div>
            ))}
          </div>
          <button onClick={() => toast({ title: "PDF descargado", description: `Informe de ${c.nombre}.pdf` })} className="btn-primary mt-6 w-full"><Icon name="download" className="h-4 w-4" /> Descargar PDF</button>
        </SectionCard>

        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Documentos cargados">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Icon name="file" className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-600">Cédula de identidad.pdf</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3.5">
                <Icon name="user" className="h-5 w-5 text-slate-400" />
                <span className="text-sm font-medium text-slate-600">Foto carnet.jpg</span>
              </div>
            </div>
          </SectionCard>

          <SectionCard title="Test realizados">
            <div className="space-y-2.5">
              {c.tests.map((t) => (
                <div key={t.nombre} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
                  <span className="flex items-center gap-2 text-sm font-medium text-slate-800"><Icon name="flask" className="h-4 w-4 text-brand-500" /> {t.nombre}</span>
                  <StatusBadge status={t.estado} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Historial de evaluaciones e informes">
            <Timeline items={[
              { titulo: "Informe generado y aprobado", detalle: c.cargo, tiempo: c.fecha, tono: "aprobado" },
              { titulo: "Test psicológicos completados", detalle: c.tests.map((t) => t.nombre).join(", "), tiempo: c.fecha, tono: "test" },
              { titulo: "Entrevista realizada", detalle: c.psicologo, tiempo: c.fecha, tono: "agenda" },
              { titulo: "Evaluación agendada", detalle: c.empresa, tiempo: c.fecha, tono: "agenda" },
            ]} />
            <Link href={`/evaluaciones/${c.id}`} className="btn-ghost mt-2 w-full">Ver evaluación completa →</Link>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
