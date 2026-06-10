"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/Misc";
import { ProgressBar } from "@/components/ui/Charts";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findTest } from "@/lib/data";

const dimensiones = [
  { label: "Dominancia", valor: 78, color: "#3563ef" },
  { label: "Influencia", valor: 64, color: "#06b6d4" },
  { label: "Estabilidad", valor: 52, color: "#8b5cf6" },
  { label: "Cumplimiento", valor: 71, color: "#10b981" },
];

export default function TestResultadoPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const t = findTest(id);
  if (!t) return <div className="card p-8 text-center text-slate-500">Test no encontrado.</div>;

  return (
    <div>
      <PageHeader
        title={t.nombre}
        subtitle="Resultados automáticos e interpretación"
        breadcrumb={[{ label: "Test Psicológicos", href: "/test" }, { label: t.nombre }]}
        actions={
          <>
            <Link href="/test/aplicar" className="btn-ghost"><Icon name="send" className="h-4 w-4" /> Aplicar a candidato</Link>
            <button onClick={() => toast({ title: "Enviado a informe", description: "Resultados agregados al informe.", tone: "info" })} className="btn-primary"><Icon name="file" className="h-4 w-4" /> Enviar a informe</button>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Puntajes por dimensión">
            <div className="space-y-4">
              {dimensiones.map((d) => (
                <div key={d.label}>
                  <div className="mb-1.5 flex justify-between text-sm"><span className="font-medium text-slate-700">{d.label}</span><span className="font-semibold text-slate-800">{d.valor}%</span></div>
                  <ProgressBar value={d.valor} color={d.color} />
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Interpretación automática">
            <p className="text-sm leading-relaxed text-slate-600">
              El perfil evidencia una marcada orientación a la <strong>dominancia</strong> y al <strong>cumplimiento</strong> de normas,
              lo que sugiere un candidato decidido, orientado a resultados y respetuoso de los procedimientos.
              La estabilidad en rango medio indica adaptabilidad ante cambios, aunque puede requerir apoyo en
              contextos de alta incertidumbre.
            </p>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Fortalezas">
            <ul className="space-y-2.5">
              {["Orientación a resultados", "Toma de decisiones", "Cumplimiento normativo", "Tolerancia a la presión"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><Icon name="check" className="h-4 w-4 text-emerald-500" /> {f}</li>
              ))}
            </ul>
          </SectionCard>
          <SectionCard title="Riesgos / Áreas a desarrollar">
            <ul className="space-y-2.5">
              {["Flexibilidad ante cambios", "Trabajo colaborativo", "Comunicación empática"].map((f) => (
                <li key={f} className="flex items-center gap-2 text-sm text-slate-700"><Icon name="alert" className="h-4 w-4 text-amber-500" /> {f}</li>
              ))}
            </ul>
          </SectionCard>
          <SectionCard title="Recomendaciones">
            <p className="text-sm text-slate-600">Apto para cargos de responsabilidad operativa. Se sugiere acompañamiento en habilidades blandas durante el período de inducción.</p>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
