"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { SectionCard } from "@/components/ui/Misc";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findCandidato } from "@/lib/data";

export default function PortalCandidatoPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const c = findCandidato(id);
  if (!c) return <div className="card p-8 text-center text-slate-500">Candidato no encontrado.</div>;

  return (
    <div>
      <Link href="/portal" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"><Icon name="arrowLeft" className="h-4 w-4" /> Volver al portal</Link>

      <div className="mx-auto max-w-2xl">
        <SectionCard>
          <div className="flex items-center gap-4 border-b border-slate-100 pb-5">
            <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-cyanx-500 text-xl font-bold text-white">
              {c.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}
            </span>
            <div>
              <h1 className="text-xl font-bold text-slate-900">{c.nombre}</h1>
              <p className="text-sm text-slate-500">{c.cargo}</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 text-sm">
            <div><p className="text-xs text-slate-400">Fecha de evaluación</p><p className="font-medium text-slate-800">{c.fecha}</p></div>
            <div><p className="text-xs text-slate-400">Estado</p><div className="mt-0.5"><StatusBadge status={c.estado} /></div></div>
            <div><p className="text-xs text-slate-400">Resultado final</p><div className="mt-0.5"><StatusBadge status={c.resultado} /></div></div>
            <div><p className="text-xs text-slate-400">Psicólogo evaluador</p><p className="font-medium text-slate-800">{c.psicologo}</p></div>
          </div>

          <div className="mt-6 rounded-xl bg-slate-50 p-5">
            <p className="text-sm font-semibold text-slate-700">Información disponible para la empresa</p>
            <p className="mt-1.5 text-sm text-slate-500">
              Como empresa cliente tienes acceso al resultado final y al informe PDF. Los detalles clínicos
              y respuestas individuales son confidenciales y de manejo exclusivo del psicólogo evaluador.
            </p>
          </div>

          <button
            onClick={() => toast({ title: "Informe descargado", description: `Informe_${c.nombre}.pdf` })}
            disabled={c.resultado === "—"}
            className="btn-primary mt-6 w-full py-3"
          >
            <Icon name="download" className="h-4 w-4" /> {c.resultado === "—" ? "Informe aún no disponible" : "Descargar informe PDF"}
          </button>
        </SectionCard>
      </div>
    </div>
  );
}
