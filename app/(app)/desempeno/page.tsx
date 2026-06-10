"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { KpiCard } from "@/components/ui/KpiCard";
import { SectionCard } from "@/components/ui/Misc";
import { ProgressBar, BarChart } from "@/components/ui/Charts";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { empresas } from "@/lib/data";

const procesos = [
  { id: "d1", nombre: "Evaluación Anual 2026 — Operaciones", empresa: "Minera Cerro Andino S.A.", tipo: "360°", avance: 72, estado: "En revisión", participantes: 84 },
  { id: "d2", nombre: "Desempeño Q2 — Administración", empresa: "Constructora Pacífico Ltda.", tipo: "180°", avance: 100, estado: "Finalizado", participantes: 32 },
  { id: "d3", nombre: "Autoevaluación Semestral", empresa: "Transportes Atacama SpA", tipo: "Autoevaluación", avance: 45, estado: "Pendiente", participantes: 21 },
];

const ranking = [
  { area: "Operaciones", nota: 6.2 }, { area: "Administración", nota: 5.8 },
  { area: "Prevención", nota: 6.5 }, { area: "Logística", nota: 5.4 },
];

export default function DesempenoPage() {
  const { toast } = useToast();
  const [crear, setCrear] = useState(false);
  const [cuestionario, setCuestionario] = useState(false);
  const [resultados, setResultados] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Evaluación de Desempeño"
        subtitle="Procesos de evaluación 90°, 180° y 360°"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Desempeño" }]}
        actions={<button onClick={() => setCrear(true)} className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Crear evaluación</button>}
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KpiCard label="Procesos activos" value="3" icon="chart" tone="brand" />
        <KpiCard label="Empresas participantes" value="3" icon="building" tone="cyan" />
        <KpiCard label="Avance promedio" value="72%" icon="activity" tone="violet" />
        <KpiCard label="Nota promedio" value="5.9" icon="trophy" tone="emerald" />
      </div>

      <div className="mt-6 grid gap-5 lg:grid-cols-3">
        <SectionCard title="Procesos activos" className="lg:col-span-2">
          <div className="space-y-3">
            {procesos.map((p) => (
              <div key={p.id} className="rounded-xl border border-slate-100 p-4">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-medium text-slate-800">{p.nombre}</p>
                    <p className="text-xs text-slate-400">{p.empresa} · {p.participantes} participantes · {p.tipo}</p>
                  </div>
                  <StatusBadge status={p.estado} />
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <ProgressBar value={p.avance} />
                  <span className="text-xs font-semibold text-slate-600">{p.avance}%</span>
                </div>
                <div className="mt-3 flex gap-2">
                  <button onClick={() => setCuestionario(true)} className="btn-ghost text-xs"><Icon name="clipboard" className="h-3.5 w-3.5" /> Cuestionario</button>
                  <button onClick={() => setResultados(p.nombre)} className="btn-soft text-xs"><Icon name="chart" className="h-3.5 w-3.5" /> Ver resultados</button>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        <SectionCard title="Comparativo histórico">
          <BarChart data={[{ mes: "2023", valor: 52 }, { mes: "2024", valor: 56 }, { mes: "2025", valor: 58 }, { mes: "2026", valor: 59 }]} color="#8b5cf6" height={160} />
          <p className="mt-3 text-xs text-slate-400">Nota promedio anual (escala 1 a 7, ×10)</p>
        </SectionCard>
      </div>

      {/* Modal crear */}
      <Modal open={crear} onClose={() => setCrear(false)} title="Crear evaluación de desempeño" size="lg"
        footer={<>
          <button onClick={() => setCrear(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Proceso creado", description: "Evaluación de desempeño configurada." }); setCrear(false); }} className="btn-primary">Crear proceso</button>
        </>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Nombre del proceso</label><input className="input" /></div>
          <div><label className="label">Empresa</label><select className="input">{empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}</select></div>
          <div><label className="label">Tipo</label><select className="input"><option>Autoevaluación</option><option>Evaluación por jefatura</option><option>Evaluación 180°</option><option>Evaluación 360°</option></select></div>
          <div><label className="label">Áreas participantes</label><input className="input" placeholder="Operaciones, Admin…" /></div>
          <div><label className="label">Fecha inicio</label><input type="date" className="input" /></div>
          <div><label className="label">Fecha cierre</label><input type="date" className="input" /></div>
          <div className="sm:col-span-2"><label className="label">Competencias a evaluar</label><input className="input" placeholder="Liderazgo, trabajo en equipo, orientación a resultados…" /></div>
          <div className="sm:col-span-2"><label className="label">Escala de puntuación</label><input className="input" defaultValue="1 a 7" disabled /></div>
        </div>
      </Modal>

      {/* Modal cuestionario */}
      <Modal open={cuestionario} onClose={() => setCuestionario(false)} title="Cuestionario de competencias"
        footer={<>
          <button onClick={() => { toast({ title: "Avance guardado" }); }} className="btn-ghost">Guardar avance</button>
          <button onClick={() => { toast({ title: "Evaluación enviada" }); setCuestionario(false); }} className="btn-primary">Enviar evaluación</button>
        </>}>
        <div className="space-y-5">
          {["Liderazgo y dirección de equipos", "Orientación a resultados", "Comunicación efectiva"].map((comp) => (
            <div key={comp}>
              <p className="mb-2 text-sm font-semibold text-slate-700">{comp}</p>
              <div className="flex gap-1.5">
                {[1, 2, 3, 4, 5, 6, 7].map((n) => (
                  <button key={n} className="h-9 flex-1 rounded-lg bg-slate-100 text-sm font-medium text-slate-600 transition hover:bg-brand-100 hover:text-brand-700">{n}</button>
                ))}
              </div>
              <textarea rows={2} className="input mt-2" placeholder="Comentarios…" />
            </div>
          ))}
        </div>
      </Modal>

      {/* Modal resultados */}
      <Modal open={!!resultados} onClose={() => setResultados(null)} title="Resultados del proceso" size="lg"
        footer={<button onClick={() => { toast({ title: "Reporte descargado" }); setResultados(null); }} className="btn-primary"><Icon name="download" className="h-4 w-4" /> Descargar reporte ejecutivo</button>}>
        <div className="space-y-5">
          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 p-4 text-center"><p className="text-2xl font-bold text-emerald-700">5.9</p><p className="text-xs text-emerald-600">Nota final</p></div>
            <div className="rounded-xl bg-brand-50 p-4 text-center"><p className="text-2xl font-bold text-brand-700">+0.3</p><p className="text-xs text-brand-600">vs. período anterior</p></div>
            <div className="rounded-xl bg-amber-50 p-4 text-center"><p className="text-2xl font-bold text-amber-700">2</p><p className="text-xs text-amber-600">Brechas clave</p></div>
          </div>
          <div>
            <p className="mb-3 text-sm font-semibold text-slate-700">Ranking por área</p>
            <div className="space-y-2.5">
              {ranking.map((r) => (
                <div key={r.area}><div className="mb-1 flex justify-between text-sm"><span className="text-slate-600">{r.area}</span><span className="font-semibold text-slate-800">{r.nota}</span></div><ProgressBar value={(r.nota / 7) * 100} /></div>
              ))}
            </div>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-sm font-semibold text-emerald-700">Fortalezas</p><ul className="mt-2 space-y-1 text-sm text-slate-600"><li>• Cumplimiento de objetivos</li><li>• Compromiso con seguridad</li></ul></div>
            <div className="rounded-xl bg-slate-50 p-4"><p className="text-sm font-semibold text-amber-700">Brechas / Compromisos</p><ul className="mt-2 space-y-1 text-sm text-slate-600"><li>• Comunicación interáreas</li><li>• Delegación efectiva</li></ul></div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
