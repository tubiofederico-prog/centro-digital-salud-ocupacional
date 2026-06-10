"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, MiniStat } from "@/components/ui/Misc";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findCandidato } from "@/lib/data";

export default function EvaluacionDetallePage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const c = findCandidato(id);
  const [reagendar, setReagendar] = useState(false);

  if (!c) return <div className="card p-8 text-center text-slate-500">Evaluación no encontrada.</div>;

  return (
    <div>
      <PageHeader
        title={c.nombre}
        subtitle={`${c.cargo} · ${c.empresa}`}
        breadcrumb={[{ label: "Evaluaciones", href: "/evaluaciones" }, { label: c.nombre }]}
        actions={<StatusBadge status={c.estado} />}
      />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <SectionCard title="Datos del candidato">
            <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {[
                ["Nombre", c.nombre], ["RUT", c.rut], ["Email", c.email], ["Teléfono", c.telefono],
                ["Edad", `${c.edad} años`], ["Cargo postulado", c.cargo],
              ].map(([k, v]) => (
                <div key={k}><p className="text-xs text-slate-400">{k}</p><p className="text-sm font-medium text-slate-800">{v}</p></div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Test asignados">
            <div className="space-y-2.5">
              {c.tests.map((t) => (
                <div key={t.nombre} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
                  <div className="flex items-center gap-3">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-50 text-brand-600"><Icon name="flask" className="h-4 w-4" /></span>
                    <span className="text-sm font-medium text-slate-800">{t.nombre}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <StatusBadge status={t.estado} />
                    <Link href="/test/aplicar" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Ver respuestas</Link>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Documentos cargados">
            <div className="grid gap-3 sm:grid-cols-3">
              {["Cédula de identidad.pdf", "Currículum.pdf", "Consentimiento.pdf"].map((d) => (
                <div key={d} className="flex items-center gap-2 rounded-xl bg-slate-50 p-3">
                  <Icon name="file" className="h-5 w-5 text-slate-400" />
                  <span className="truncate text-xs font-medium text-slate-600">{d}</span>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard title="Resultado automático y observaciones">
            <div className="rounded-xl bg-slate-50 p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-slate-500">Resultado preliminar del sistema</span>
                <StatusBadge status={c.resultado} />
              </div>
              <p className="mt-3 text-sm text-slate-600">
                El candidato presenta un perfil conductual orientado a la tarea, con buena tolerancia a la presión.
                Se recomienda profundizar en habilidades de comunicación durante la entrevista.
              </p>
            </div>
          </SectionCard>
        </div>

        <div className="space-y-5">
          <SectionCard title="Empresa">
            <p className="text-sm font-semibold text-slate-800">{c.empresa}</p>
            <Link href={`/empresas/${c.empresaId}`} className="mt-1 inline-block text-sm font-semibold text-brand-600 hover:text-brand-700">Ver empresa →</Link>
          </SectionCard>

          <SectionCard title="Entrevista agendada">
            <MiniStat icon="calendar" label="Fecha y hora" value={`${c.fecha} ${c.hora}`} />
            <div className="mt-3"><MiniStat icon="user" label="Psicólogo" value={c.psicologo.replace("Ps. ", "")} /></div>
          </SectionCard>

          <SectionCard title="Acciones">
            <div className="space-y-2.5">
              <Link href="/test/aplicar" className="btn-ghost w-full justify-start"><Icon name="eye" className="h-4 w-4" /> Ver respuestas</Link>
              <Link href="/informes/i1" className="btn-soft w-full justify-start"><Icon name="file" className="h-4 w-4" /> Generar informe</Link>
              <button onClick={() => toast({ title: "Informe enviado al cliente", description: c.empresa, tone: "info" })} className="btn-ghost w-full justify-start"><Icon name="send" className="h-4 w-4" /> Enviar al cliente</button>
              <button onClick={() => setReagendar(true)} className="btn-ghost w-full justify-start"><Icon name="calendar" className="h-4 w-4" /> Reagendar</button>
              <button onClick={() => { toast({ title: "Evaluación finalizada" }); router.push("/evaluaciones"); }} className="btn-primary w-full justify-start"><Icon name="checkCircle" className="h-4 w-4" /> Marcar como finalizada</button>
            </div>
          </SectionCard>
        </div>
      </div>

      <Modal open={reagendar} onClose={() => setReagendar(false)} title="Reagendar entrevista"
        footer={<>
          <button onClick={() => setReagendar(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Entrevista reagendada", description: "Se notificó al candidato y la empresa." }); setReagendar(false); }} className="btn-primary">Confirmar</button>
        </>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Nueva fecha</label><input type="date" className="input" defaultValue={c.fecha} /></div>
          <div><label className="label">Nueva hora</label><input type="time" className="input" defaultValue={c.hora} /></div>
        </div>
        <div className="mt-4"><label className="label">Motivo</label><textarea rows={3} className="input" placeholder="Motivo del cambio…" /></div>
      </Modal>
    </div>
  );
}
