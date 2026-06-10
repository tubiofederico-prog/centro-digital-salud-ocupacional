"use client";

import React, { useState } from "react";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Field } from "@/components/ui/Misc";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findInforme } from "@/lib/data";

export default function InformeEditorPage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const inf = findInforme(id);
  const [conclusion, setConclusion] = useState(inf?.resultado ?? "Recomendable");
  const [pdf, setPdf] = useState(false);

  if (!inf) return <div className="card p-8 text-center text-slate-500">Informe no encontrado.</div>;

  return (
    <div>
      <PageHeader
        title="Editor de informe"
        subtitle={`${inf.candidato} · ${inf.cargo}`}
        breadcrumb={[{ label: "Informes", href: "/informes" }, { label: inf.candidato }]}
        actions={<StatusBadge status={inf.estado} />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Datos generales">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Candidato"><input className="input" defaultValue={inf.candidato} /></Field>
              <Field label="Cargo"><input className="input" defaultValue={inf.cargo} /></Field>
              <Field label="Empresa"><input className="input" defaultValue={inf.empresa} /></Field>
              <Field label="Psicólogo"><input className="input" defaultValue={inf.psicologo} /></Field>
            </div>
          </SectionCard>

          <SectionCard title="Resultado de test">
            <textarea rows={3} className="input" defaultValue="El candidato presenta un perfil conductual orientado a la tarea, con adecuada tolerancia a la presión y cumplimiento normativo. Puntajes dentro de rangos esperados para el cargo." />
          </SectionCard>

          <SectionCard title="Observaciones de entrevista">
            <textarea rows={3} className="input" defaultValue="Durante la entrevista mostró buena disposición, comunicación clara y coherencia con su trayectoria laboral. Se observa motivación por el cargo." />
          </SectionCard>

          <SectionCard title="Conclusión">
            <div className="grid gap-3 sm:grid-cols-3">
              {["Recomendable", "Recomendable con observaciones", "No recomendable"].map((c) => (
                <button key={c} onClick={() => setConclusion(c as any)} className={`rounded-xl border p-3.5 text-left text-sm font-medium transition ${conclusion === c ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600"}`}>{c}</button>
              ))}
            </div>
            <div className="mt-4">
              <Field label="Recomendaciones finales"><textarea rows={3} className="input" defaultValue="Se sugiere acompañamiento en habilidades blandas durante el período de inducción." /></Field>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Estado del informe">
            <div className="rounded-xl bg-slate-50 p-4">
              <StatusBadge status={inf.estado} />
              <p className="mt-3 text-sm text-slate-500">Última edición: {inf.fecha}</p>
            </div>
          </SectionCard>
          <SectionCard title="Acciones">
            <div className="space-y-2.5">
              <button onClick={() => toast({ title: "Borrador guardado" })} className="btn-ghost w-full justify-start"><Icon name="edit" className="h-4 w-4" /> Guardar borrador</button>
              <button onClick={() => toast({ title: "Enviado a revisión", tone: "info" })} className="btn-ghost w-full justify-start"><Icon name="send" className="h-4 w-4" /> Enviar a revisión</button>
              <button onClick={() => toast({ title: "Informe aprobado" })} className="btn-soft w-full justify-start"><Icon name="checkCircle" className="h-4 w-4" /> Aprobar informe</button>
              <button onClick={() => toast({ title: "Enviado a la empresa", description: inf.empresa, tone: "info" })} className="btn-ghost w-full justify-start"><Icon name="building" className="h-4 w-4" /> Enviar a empresa</button>
              <button onClick={() => setPdf(true)} className="btn-primary w-full justify-start"><Icon name="download" className="h-4 w-4" /> Descargar PDF</button>
            </div>
          </SectionCard>
        </div>
      </div>

      {/* PDF preview mock */}
      <Modal open={pdf} onClose={() => setPdf(false)} title="Vista previa del informe (PDF)" size="lg"
        footer={<>
          <button onClick={() => setPdf(false)} className="btn-ghost">Cerrar</button>
          <button onClick={() => { toast({ title: "PDF descargado", description: `Informe_${inf.candidato}.pdf` }); setPdf(false); }} className="btn-primary"><Icon name="download" className="h-4 w-4" /> Descargar</button>
        </>}>
        <div className="rounded-xl border border-slate-200 bg-white p-8">
          <div className="flex items-center justify-between border-b border-slate-100 pb-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white"><Icon name="heart" className="h-5 w-5" /></div>
              <div><p className="text-sm font-bold text-slate-900">Centro Digital de Salud Ocupacional</p><p className="text-xs text-slate-400">Informe psicolaboral confidencial</p></div>
            </div>
            <span className="text-xs text-slate-400">N° {inf.id.toUpperCase()}</span>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
            {[["Candidato", inf.candidato], ["Cargo", inf.cargo], ["Empresa", inf.empresa], ["Psicólogo", inf.psicologo], ["Fecha", inf.fecha]].map(([k, v]) => (
              <div key={k}><p className="text-xs text-slate-400">{k}</p><p className="font-medium text-slate-800">{v}</p></div>
            ))}
          </div>
          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">Conclusión</p>
            <div className="mt-2"><StatusBadge status={conclusion} /></div>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              En base a la evaluación psicolaboral aplicada, el candidato presenta un perfil acorde a los
              requerimientos del cargo. Se recomienda su incorporación considerando las observaciones señaladas.
            </p>
          </div>
          <div className="mt-10 flex justify-end">
            <div className="text-center">
              <div className="mx-auto w-40 border-b border-slate-300" />
              <p className="mt-1 text-xs text-slate-400">{inf.psicologo}</p>
              <p className="text-[10px] text-slate-300">Psicólogo/a evaluador/a</p>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
}
