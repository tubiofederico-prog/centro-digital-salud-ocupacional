"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/Misc";
import { ProgressBar } from "@/components/ui/Charts";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findCurso } from "@/lib/data";

export default function AulaCursoPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const c = findCurso(id) ?? { nombre: "Curso", instructor: "Ps. Joaquín Herrera", temario: [] as string[] };
  const [comentario, setComentario] = useState("");
  const [comentarios, setComentarios] = useState([
    { autor: "Paula M.", texto: "Excelente sesión, muy aplicable.", t: "Hace 2 días" },
    { autor: "Diego C.", texto: "¿Habrá grabación disponible?", t: "Ayer" },
  ]);

  return (
    <div>
      <PageHeader title={c.nombre} subtitle={`Instructor: ${"instructor" in c ? c.instructor : ""}`} breadcrumb={[{ label: "Aula Virtual", href: "/aula" }, { label: c.nombre }]} />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="card overflow-hidden">
            <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-brand-600 to-violetx-500 text-white">
              <Icon name="video" className="h-16 w-16" />
              <button onClick={() => toast({ title: "Abriendo Zoom…", description: "Sesión en vivo (mock).", tone: "info" })} className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-brand-600">
                <Icon name="video" className="h-4 w-4" /> Entrar a la sesión en vivo
              </button>
            </div>
            <div className="p-5">
              <p className="text-sm text-slate-600">Próxima sesión en vivo: <strong>Miércoles 25 de junio · 18:00 hrs</strong></p>
            </div>
          </div>

          <SectionCard title="Material del curso">
            <div className="grid gap-3 sm:grid-cols-2">
              {["Presentación módulo 1.pdf", "Guía de aplicación.pdf", "Lectura complementaria.pdf", "Plantilla de trabajo.xlsx"].map((m) => (
                <button key={m} onClick={() => toast({ title: "Descargando…", description: m })} className="flex items-center gap-3 rounded-xl border border-slate-100 p-3.5 text-left transition hover:bg-slate-50">
                  <Icon name="file" className="h-5 w-5 text-brand-500" />
                  <span className="flex-1 truncate text-sm font-medium text-slate-700">{m}</span>
                  <Icon name="download" className="h-4 w-4 text-slate-400" />
                </button>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Foro del curso">
            <div className="space-y-3">
              {comentarios.map((cm, i) => (
                <div key={i} className="flex gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">{cm.autor[0]}</span>
                  <div className="flex-1 rounded-xl bg-slate-50 p-3">
                    <p className="text-sm font-semibold text-slate-800">{cm.autor} <span className="ml-2 text-xs font-normal text-slate-400">{cm.t}</span></p>
                    <p className="text-sm text-slate-600">{cm.texto}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <input value={comentario} onChange={(e) => setComentario(e.target.value)} placeholder="Escribe un comentario…" className="input" />
              <button onClick={() => { if (comentario.trim()) { setComentarios((p) => [...p, { autor: "Tú", texto: comentario, t: "Ahora" }]); setComentario(""); } }} className="btn-primary shrink-0"><Icon name="send" className="h-4 w-4" /></button>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Tu progreso">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900">65%</p>
              <p className="text-xs text-slate-400">completado</p>
              <div className="mt-3"><ProgressBar value={65} /></div>
            </div>
          </SectionCard>
          <SectionCard title="Evaluación del curso">
            <p className="text-sm text-slate-600">Completa la evaluación final para obtener tu certificado.</p>
            <Link href="/test/aplicar" className="btn-soft mt-3 w-full"><Icon name="clipboard" className="h-4 w-4" /> Realizar evaluación</Link>
          </SectionCard>
          <SectionCard title="Certificado">
            <button onClick={() => toast({ title: "Certificado descargado", description: "Certificado_CDSO.pdf" })} className="btn-primary w-full"><Icon name="download" className="h-4 w-4" /> Descargar certificado</button>
            <Link href="/verificar" className="mt-2 inline-flex w-full items-center justify-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"><Icon name="qr" className="h-4 w-4" /> Verificar autenticidad</Link>
          </SectionCard>
        </div>
      </div>
    </div>
  );
}
