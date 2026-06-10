"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ProgressBar } from "@/components/ui/Charts";
import { Icon } from "@/components/ui/Icon";

const preguntas = [
  { texto: "En el trabajo, tiendo a…", opciones: ["Tomar la iniciativa", "Analizar antes de actuar", "Apoyar al equipo", "Seguir procedimientos"] },
  { texto: "Ante un conflicto prefiero…", opciones: ["Enfrentarlo directamente", "Buscar consenso", "Mediar con calma", "Aplicar la norma"] },
  { texto: "Cuando hay una fecha límite…", opciones: ["Acelero el ritmo", "Organizo un plan", "Pido ayuda al equipo", "Reviso cada detalle"] },
  { texto: "Me motiva principalmente…", opciones: ["Lograr metas", "Reconocimiento", "Buen ambiente", "Hacer las cosas bien"] },
  { texto: "Frente a un cambio inesperado…", opciones: ["Lo asumo rápido", "Lo evalúo", "Lo converso", "Busco la norma aplicable"] },
];

export default function AplicarTestPage() {
  const [intro, setIntro] = useState(true);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);
  const [sel, setSel] = useState<{ mas?: number; menos?: number }>({});

  const progreso = Math.round(((idx + (done ? 1 : 0)) / preguntas.length) * 100);

  const next = () => {
    if (idx < preguntas.length - 1) { setIdx(idx + 1); setSel({}); }
    else setDone(true);
  };

  if (intro) {
    return (
      <Wrapper>
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"><Icon name="flask" className="h-8 w-8" /></div>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">Test de Estilos de Trabajo</h1>
          <p className="mt-2 text-slate-500">Bienvenido/a. Este test toma aproximadamente 15 minutos.</p>
        </div>
        <div className="mt-6 space-y-3 rounded-xl bg-slate-50 p-5 text-sm text-slate-600">
          <p className="flex gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-500" /> No hay respuestas correctas o incorrectas.</p>
          <p className="flex gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-500" /> En cada pregunta marca lo que MÁS (+) y MENOS (−) te representa.</p>
          <p className="flex gap-2"><Icon name="check" className="h-5 w-5 shrink-0 text-emerald-500" /> Tu avance se guarda automáticamente.</p>
        </div>
        <button onClick={() => setIntro(false)} className="btn-primary mt-6 w-full py-3">Comenzar test</button>
      </Wrapper>
    );
  }

  if (done) {
    return (
      <Wrapper>
        <div className="flex flex-col items-center py-6 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="checkCircle" className="h-8 w-8" /></div>
          <h1 className="mt-5 text-2xl font-bold text-slate-900">¡Test completado correctamente!</h1>
          <p className="mt-2 text-slate-500">Gracias por tu tiempo. Tus respuestas fueron registradas y enviadas al equipo evaluador.</p>
          <div className="mt-6 flex gap-3">
            <Link href="/test/t1" className="btn-ghost">Ver resultados (psicólogo)</Link>
            <Link href="/dashboard" className="btn-primary">Finalizar</Link>
          </div>
        </div>
      </Wrapper>
    );
  }

  const p = preguntas[idx];
  return (
    <Wrapper>
      <div className="mb-6">
        <div className="mb-2 flex justify-between text-sm"><span className="font-medium text-slate-600">Pregunta {idx + 1} de {preguntas.length}</span><span className="text-slate-400">{progreso}%</span></div>
        <ProgressBar value={progreso} />
      </div>
      <h2 className="text-xl font-bold text-slate-900">{p.texto}</h2>
      <p className="mt-1 text-sm text-slate-500">Marca la que MÁS (+) y la que MENOS (−) te representa.</p>
      <div className="mt-5 space-y-2.5">
        {p.opciones.map((o, i) => (
          <div key={i} className={`flex items-center justify-between rounded-xl border px-4 py-3.5 transition ${sel.mas === i ? "border-emerald-300 bg-emerald-50" : sel.menos === i ? "border-rose-300 bg-rose-50" : "border-slate-200"}`}>
            <span className="text-sm font-medium text-slate-700">{o}</span>
            <div className="flex gap-2">
              <button onClick={() => setSel((s) => ({ ...s, mas: i }))} className={`h-8 w-8 rounded-lg text-sm font-bold ${sel.mas === i ? "bg-emerald-500 text-white" : "bg-emerald-50 text-emerald-600"}`}>+</button>
              <button onClick={() => setSel((s) => ({ ...s, menos: i }))} className={`h-8 w-8 rounded-lg text-sm font-bold ${sel.menos === i ? "bg-rose-500 text-white" : "bg-rose-50 text-rose-600"}`}>−</button>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 flex items-center justify-between">
        <span className="flex items-center gap-1.5 text-xs text-slate-400"><Icon name="check" className="h-3.5 w-3.5 text-emerald-500" /> Guardado automático</span>
        <button onClick={next} disabled={sel.mas === undefined || sel.menos === undefined} className="btn-primary">{idx < preguntas.length - 1 ? "Siguiente" : "Finalizar"} <Icon name="arrowRight" className="h-4 w-4" /></button>
      </div>
    </Wrapper>
  );
}

function Wrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="mx-auto max-w-xl">
      <Link href="/test" className="mb-4 inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 hover:text-slate-800"><Icon name="arrowLeft" className="h-4 w-4" /> Volver al catálogo</Link>
      <div className="card p-7 sm:p-9">{children}</div>
    </div>
  );
}
