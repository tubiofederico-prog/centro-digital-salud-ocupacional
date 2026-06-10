"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Field, Stepper } from "@/components/ui/Misc";
import { Icon } from "@/components/ui/Icon";
import { empresas, psicologos, tests } from "@/lib/data";

export default function NuevaEvaluacionPage() {
  const [creada, setCreada] = useState(false);
  const [testsSel, setTestsSel] = useState<string[]>(["Test DISC"]);

  const toggleTest = (n: string) =>
    setTestsSel((p) => (p.includes(n) ? p.filter((x) => x !== n) : [...p, n]));

  if (creada) {
    return (
      <div>
        <PageHeader title="Evaluación creada" breadcrumb={[{ label: "Evaluaciones", href: "/evaluaciones" }, { label: "Nueva" }]} />
        <div className="mx-auto max-w-2xl">
          <SectionCard>
            <div className="flex flex-col items-center py-6 text-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                <Icon name="checkCircle" className="h-8 w-8" />
              </div>
              <h2 className="mt-5 text-2xl font-bold text-slate-900">¡Evaluación agendada con éxito!</h2>
              <p className="mt-2 max-w-md text-slate-500">Se han enviado las notificaciones simuladas correspondientes.</p>
            </div>
            <div className="space-y-3">
              {[
                { ic: "mail", t: "Correo enviado al candidato", d: "Incluye link de entrevista, formulario de pre-evaluación y acceso a test psicológicos." },
                { ic: "building", t: "Correo enviado a la empresa", d: "Notificación de reserva confirmada con fecha y candidato." },
                { ic: "user", t: "Notificación al psicólogo asignado", d: "Agenda actualizada con el nuevo bloque de entrevista." },
              ].map((x) => (
                <div key={x.t} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm">
                    <Icon name={x.ic as any} className="h-4 w-4" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-slate-800">{x.t}</p>
                    <p className="text-[13px] text-slate-500">{x.d}</p>
                  </div>
                  <Icon name="check" className="ml-auto h-5 w-5 text-emerald-500" />
                </div>
              ))}
            </div>
            <div className="mt-6 flex justify-center gap-3">
              <Link href="/evaluaciones" className="btn-ghost">Ver todas las evaluaciones</Link>
              <button onClick={() => setCreada(false)} className="btn-primary">Crear otra</button>
            </div>
          </SectionCard>
        </div>
      </div>
    );
  }

  return (
    <div>
      <PageHeader
        title="Nueva evaluación"
        subtitle="Completa los datos para agendar una evaluación psicolaboral"
        breadcrumb={[{ label: "Evaluaciones", href: "/evaluaciones" }, { label: "Nueva" }]}
      />

      <div className="mx-auto max-w-3xl">
        <div className="mb-6">
          <Stepper steps={["Datos", "Agenda", "Confirmación"]} current={0} />
        </div>

        <form onSubmit={(e) => { e.preventDefault(); setCreada(true); }} className="space-y-5">
          <SectionCard title="Datos de la evaluación">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Empresa cliente">
                <select required className="input">
                  {empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}
                </select>
              </Field>
              <Field label="Cargo postulado">
                <input required className="input" placeholder="Ej: Operador de equipo pesado" />
              </Field>
              <Field label="Nombre del candidato">
                <input required className="input" placeholder="Nombre completo" />
              </Field>
              <Field label="Email del candidato">
                <input required type="email" className="input" placeholder="candidato@mail.com" />
              </Field>
              <Field label="Teléfono">
                <input className="input" placeholder="+56 9 ..." />
              </Field>
              <Field label="Psicólogo asignado">
                <select className="input">
                  {psicologos.map((p) => <option key={p.id}>{p.nombre}</option>)}
                </select>
              </Field>
              <Field label="Fecha">
                <input required type="date" className="input" defaultValue="2026-06-15" />
              </Field>
              <Field label="Hora">
                <input required type="time" className="input" defaultValue="09:30" />
              </Field>
            </div>
          </SectionCard>

          <SectionCard title="Test a aplicar">
            <div className="grid gap-3 sm:grid-cols-2">
              {tests.map((t) => {
                const sel = testsSel.includes(t.nombre);
                return (
                  <button
                    type="button"
                    key={t.id}
                    onClick={() => toggleTest(t.nombre)}
                    className={`flex items-center justify-between rounded-xl border p-3.5 text-left transition ${
                      sel ? "border-brand-500 bg-brand-50" : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{t.nombre}</p>
                      <p className="text-xs text-slate-400">{t.preguntas} preguntas · {t.tiempo}</p>
                    </div>
                    <span className={`flex h-5 w-5 items-center justify-center rounded-md border ${sel ? "border-brand-500 bg-brand-600 text-white" : "border-slate-300"}`}>
                      {sel && <Icon name="check" className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          </SectionCard>

          <SectionCard title="Observaciones">
            <textarea rows={3} className="input" placeholder="Observaciones internas para el proceso…" />
          </SectionCard>

          <div className="flex justify-end gap-3">
            <Link href="/evaluaciones" className="btn-ghost">Cancelar</Link>
            <button type="submit" className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Crear evaluación</button>
          </div>
        </form>
      </div>
    </div>
  );
}
