"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Field } from "@/components/ui/Misc";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";

type Pregunta = { id: number; texto: string; opciones: string[] };

export default function ConstructorTestPage() {
  const { toast } = useToast();
  const [preview, setPreview] = useState(false);
  const [preguntas, setPreguntas] = useState<Pregunta[]>([
    { id: 1, texto: "En el trabajo, tiendo a…", opciones: ["Tomar la iniciativa", "Analizar antes de actuar", "Apoyar al equipo", "Seguir procedimientos"] },
    { id: 2, texto: "Ante un conflicto prefiero…", opciones: ["Enfrentarlo directamente", "Buscar consenso", "Mediar con calma", "Aplicar la norma"] },
  ]);

  const addPregunta = () =>
    setPreguntas((p) => [...p, { id: Date.now(), texto: "Nueva pregunta…", opciones: ["Opción A", "Opción B", "Opción C", "Opción D"] }]);

  return (
    <div>
      <PageHeader
        title="Constructor de Test"
        subtitle="Crea y configura instrumentos psicológicos"
        breadcrumb={[{ label: "Test Psicológicos", href: "/test" }, { label: "Constructor" }]}
        actions={
          <>
            <button onClick={() => setPreview(true)} className="btn-ghost"><Icon name="eye" className="h-4 w-4" /> Vista previa</button>
            <Link href="/test" onClick={() => toast({ title: "Test guardado", description: "El instrumento quedó disponible en el catálogo." })} className="btn-primary"><Icon name="check" className="h-4 w-4" /> Guardar test</Link>
          </>
        }
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <SectionCard title="Configuración general">
          <div className="space-y-4">
            <Field label="Nombre del test"><input className="input" defaultValue="Test de Estilos de Trabajo" /></Field>
            <Field label="Categoría"><select className="input"><option>Conductual</option><option>Personalidad</option><option>Competencias</option><option>Liderazgo</option></select></Field>
            <Field label="Tiempo estimado"><input className="input" defaultValue="15 min" /></Field>
            <Field label="Tipo de respuesta">
              <select className="input"><option>Más / Menos me representa</option><option>Selección única</option><option>Escala Likert</option></select>
            </Field>
            <Field label="Ponderación" hint="Configuración mock de pesos por dimensión.">
              <input className="input" defaultValue="Estándar (1.0)" />
            </Field>
          </div>
        </SectionCard>

        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Grupo de preguntas — Estilos conductuales"
            action={<button onClick={addPregunta} className="btn-soft"><Icon name="plus" className="h-4 w-4" /> Agregar pregunta</button>}>
            <div className="space-y-4">
              {preguntas.map((p, i) => (
                <div key={p.id} className="rounded-xl border border-slate-200 p-4">
                  <div className="mb-3 flex items-center gap-2">
                    <span className="flex h-6 w-6 items-center justify-center rounded-md bg-brand-100 text-xs font-bold text-brand-700">{i + 1}</span>
                    <input className="input" defaultValue={p.texto} />
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {p.opciones.map((o, oi) => (
                      <div key={oi} className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2">
                        <span className="text-xs text-slate-400">{String.fromCharCode(65 + oi)}</span>
                        <input className="flex-1 bg-transparent text-sm outline-none" defaultValue={o} />
                        <div className="flex gap-1">
                          <span title="Más me representa" className="flex h-5 w-5 items-center justify-center rounded bg-emerald-100 text-[10px] font-bold text-emerald-600">+</span>
                          <span title="Menos me representa" className="flex h-5 w-5 items-center justify-center rounded bg-rose-100 text-[10px] font-bold text-rose-600">−</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      {preview && (
        <div className="fixed inset-0 z-[90] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setPreview(false)} />
          <div className="relative w-full max-w-lg rounded-2xl bg-white p-8 shadow-soft animate-rise">
            <div className="mb-6 flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">Vista previa</span>
              <button onClick={() => setPreview(false)} className="text-slate-400 hover:text-slate-600"><Icon name="x" className="h-5 w-5" /></button>
            </div>
            <h3 className="text-lg font-bold text-slate-900">{preguntas[0].texto}</h3>
            <p className="mt-1 text-sm text-slate-500">Selecciona la opción que MÁS y la que MENOS te representa.</p>
            <div className="mt-5 space-y-2.5">
              {preguntas[0].opciones.map((o, i) => (
                <div key={i} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3">
                  <span className="text-sm text-slate-700">{o}</span>
                  <div className="flex gap-2">
                    <button className="h-7 w-7 rounded-lg bg-emerald-50 text-sm font-bold text-emerald-600">+</button>
                    <button className="h-7 w-7 rounded-lg bg-rose-50 text-sm font-bold text-rose-600">−</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
