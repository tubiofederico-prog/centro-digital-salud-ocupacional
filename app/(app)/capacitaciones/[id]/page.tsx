"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, MiniStat } from "@/components/ui/Misc";
import { Icon } from "@/components/ui/Icon";
import { findCurso, clp } from "@/lib/data";

export default function CursoDetallePage() {
  const { id } = useParams<{ id: string }>();
  const c = findCurso(id);
  if (!c) return <div className="card p-8 text-center text-slate-500">Curso no encontrado.</div>;

  return (
    <div>
      <PageHeader title={c.nombre} subtitle={`${c.modalidad} · ${c.duracion}`} breadcrumb={[{ label: "Capacitaciones", href: "/capacitaciones" }, { label: c.nombre }]} />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="flex h-40 items-center justify-center bg-gradient-to-br from-brand-500 to-cyanx-500 text-white"><Icon name="graduation" className="h-16 w-16" /></div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900">Descripción</h2>
              <p className="mt-2 text-sm text-slate-600">{c.descripcion}</p>
            </div>
          </div>

          <SectionCard title="Temario">
            <ol className="space-y-2.5">
              {c.temario.map((t, i) => (
                <li key={t} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-brand-100 text-xs font-bold text-brand-700">{i + 1}</span>
                  <span className="text-sm text-slate-700">{t}</span>
                </li>
              ))}
            </ol>
          </SectionCard>

          <div className="grid gap-5 sm:grid-cols-2">
            <SectionCard title="Objetivos">
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><Icon name="target" className="h-4 w-4 text-brand-500" /> Desarrollar competencias aplicadas.</li>
                <li className="flex gap-2"><Icon name="target" className="h-4 w-4 text-brand-500" /> Implementar herramientas prácticas.</li>
              </ul>
            </SectionCard>
            <SectionCard title="Incluye">
              <ul className="space-y-2 text-sm text-slate-600">
                <li className="flex gap-2"><Icon name="check" className="h-4 w-4 text-emerald-500" /> Material descargable</li>
                <li className="flex gap-2"><Icon name="check" className="h-4 w-4 text-emerald-500" /> Evaluación final</li>
                <li className="flex gap-2"><Icon name="check" className="h-4 w-4 text-emerald-500" /> Certificado verificable</li>
              </ul>
            </SectionCard>
          </div>
        </div>

        <div className="space-y-5">
          <SectionCard>
            <p className="text-3xl font-bold text-slate-900">{clp(c.precio)}</p>
            <p className="text-sm text-slate-400">por participante</p>
            <Link href="/capacitaciones/carrito" className="btn-primary mt-4 w-full"><Icon name="cart" className="h-4 w-4" /> Agregar al carrito</Link>
            <div className="mt-5 space-y-3 border-t border-slate-100 pt-5">
              <MiniStat icon="calendar" label="Próxima fecha" value={c.fecha} />
              <MiniStat icon="users" label="Cupos disponibles" value={String(c.cuposDisponibles)} />
              <MiniStat icon="user" label="Instructor" value={c.instructor.replace("Ps. ", "")} />
              <MiniStat icon="clock" label="Duración" value={c.duracion} />
            </div>
          </SectionCard>
          <SectionCard title="Certificación">
            <p className="text-sm text-slate-600">Al aprobar la evaluación final recibirás un certificado digital con código verificable por QR.</p>
            <Link href="/verificar" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"><Icon name="qr" className="h-4 w-4" /> Verificar certificado</Link>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
