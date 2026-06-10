"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, MiniStat } from "@/components/ui/Misc";
import { ProgressBar } from "@/components/ui/Charts";
import { Icon } from "@/components/ui/Icon";
import { cursos } from "@/lib/data";

const matriculados = [
  { id: "cur1", nombre: "Herramientas de Liderazgo", progreso: 65, proxima: "Mié 25 jun · 18:00" },
  { id: "cur2", nombre: "Primeros Auxilios Psicológicos", progreso: 100, proxima: "Finalizado" },
];

export default function AulaPage() {
  return (
    <div>
      <PageHeader
        title="Aula Virtual"
        subtitle="Tus cursos, sesiones en vivo y certificados"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Aula Virtual" }]}
        actions={<Link href="/aula/admin" className="btn-ghost"><Icon name="settings" className="h-4 w-4" /> Administración</Link>}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MiniStat icon="graduation" label="Cursos matriculados" value="2" />
        <MiniStat icon="video" label="Próximas sesiones" value="1" />
        <MiniStat icon="file" label="Material disponible" value="14" />
        <MiniStat icon="trophy" label="Certificados" value="1" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-2">
        {matriculados.map((m) => (
          <div key={m.id} className="card p-5">
            <div className="flex items-start gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyanx-500 text-white"><Icon name="graduation" className="h-6 w-6" /></div>
              <div className="flex-1">
                <h3 className="font-semibold text-slate-900">{m.nombre}</h3>
                <p className="text-xs text-slate-400">Próxima sesión: {m.proxima}</p>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={m.progreso} />
                  <span className="text-xs font-semibold text-slate-600">{m.progreso}%</span>
                </div>
              </div>
            </div>
            <div className="mt-4 flex gap-2">
              <Link href={`/aula/${m.id}`} className="btn-primary flex-1"><Icon name="arrowRight" className="h-4 w-4" /> Entrar al curso</Link>
              {m.progreso === 100 && <Link href="/verificar" className="btn-soft"><Icon name="trophy" className="h-4 w-4" /> Certificado</Link>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
