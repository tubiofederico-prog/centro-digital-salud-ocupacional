"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Field } from "@/components/ui/Misc";
import { useToast } from "@/components/ui/Toast";
import { Icon, IconName } from "@/components/ui/Icon";

const secciones: { id: string; label: string; icon: IconName }[] = [
  { id: "empresa", label: "Datos de la empresa", icon: "building" },
  { id: "correos", label: "Plantillas de correo", icon: "mail" },
  { id: "informes", label: "Plantillas de informes", icon: "file" },
  { id: "agenda", label: "Configuración de agenda", icon: "calendar" },
  { id: "test", label: "Configuración de test", icon: "flask" },
  { id: "certificados", label: "Certificados", icon: "trophy" },
  { id: "pagos", label: "Métodos de pago", icon: "cart" },
  { id: "branding", label: "Branding", icon: "sparkles" },
  { id: "notificaciones", label: "Notificaciones", icon: "bell" },
];

const plantillasCorreo = [
  "Confirmación al candidato", "Confirmación a empresa", "Credenciales aula virtual",
  "Informe disponible", "Compra aprobada", "Certificado emitido",
];

export default function ConfiguracionPage() {
  const { toast } = useToast();
  const [activa, setActiva] = useState("empresa");

  return (
    <div>
      <PageHeader title="Configuración" subtitle="Ajustes generales de la plataforma" breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Configuración" }]} />

      <div className="grid gap-5 lg:grid-cols-4">
        {/* Nav secciones */}
        <div className="card h-fit p-2">
          {secciones.map((s) => (
            <button key={s.id} onClick={() => setActiva(s.id)} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${activa === s.id ? "bg-brand-50 text-brand-700" : "text-slate-600 hover:bg-slate-50"}`}>
              <Icon name={s.icon} className={`h-4 w-4 ${activa === s.id ? "text-brand-600" : "text-slate-400"}`} /> {s.label}
            </button>
          ))}
        </div>

        {/* Contenido */}
        <div className="lg:col-span-3">
          {activa === "empresa" && (
            <SectionCard title="Datos de la empresa">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Razón social"><input className="input" defaultValue="Centro Digital de Salud Ocupacional SpA" /></Field>
                <Field label="RUT"><input className="input" defaultValue="77.555.123-4" /></Field>
                <Field label="Email contacto"><input className="input" defaultValue="contacto@cdso.cl" /></Field>
                <Field label="Teléfono"><input className="input" defaultValue="+56 2 2345 6789" /></Field>
                <Field label="Dirección"><input className="input" defaultValue="Av. Apoquindo 4500, Santiago" /></Field>
                <Field label="Sitio web"><input className="input" defaultValue="www.cdso.cl" /></Field>
              </div>
              <Guardar onClick={() => toast({ title: "Datos guardados" })} />
            </SectionCard>
          )}

          {activa === "correos" && (
            <SectionCard title="Plantillas de correo">
              <div className="space-y-2.5">
                {plantillasCorreo.map((p) => (
                  <div key={p} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
                    <div className="flex items-center gap-3"><Icon name="mail" className="h-5 w-5 text-brand-500" /><span className="text-sm font-medium text-slate-800">{p}</span></div>
                    <button onClick={() => toast({ title: "Editar plantilla", description: p, tone: "info" })} className="text-sm font-semibold text-brand-600 hover:text-brand-700">Editar</button>
                  </div>
                ))}
              </div>
            </SectionCard>
          )}

          {activa === "branding" && (
            <SectionCard title="Branding">
              <div className="space-y-5">
                <Field label="Logo">
                  <div className="flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white"><Icon name="heart" className="h-7 w-7" /></div>
                    <button onClick={() => toast({ title: "Logo actualizado" })} className="btn-ghost">Cambiar logo</button>
                  </div>
                </Field>
                <Field label="Colores de marca">
                  <div className="flex gap-3">
                    {["#1f47d6", "#06b6d4", "#8b5cf6", "#10b981"].map((c) => (
                      <span key={c} className="h-10 w-10 rounded-xl ring-2 ring-white shadow-sm" style={{ background: c }} />
                    ))}
                    <button className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-dashed border-slate-300 text-slate-400"><Icon name="plus" className="h-4 w-4" /></button>
                  </div>
                </Field>
                <Field label="Firma digital"><input className="input" defaultValue="Equipo Centro Digital de Salud Ocupacional" /></Field>
              </div>
              <Guardar onClick={() => toast({ title: "Branding guardado" })} />
            </SectionCard>
          )}

          {activa === "pagos" && (
            <SectionCard title="Métodos de pago">
              <div className="grid gap-3 sm:grid-cols-2">
                {["Tarjeta de crédito/débito", "Transferencia bancaria", "Orden de compra", "Webpay (mock)"].map((m, i) => (
                  <label key={m} className="flex items-center justify-between rounded-xl border border-slate-200 p-4">
                    <span className="text-sm font-medium text-slate-700">{m}</span>
                    <input type="checkbox" defaultChecked={i < 3} className="h-5 w-5 accent-brand-600" />
                  </label>
                ))}
              </div>
              <Guardar onClick={() => toast({ title: "Métodos guardados" })} />
            </SectionCard>
          )}

          {activa === "notificaciones" && (
            <SectionCard title="Notificaciones">
              <div className="space-y-3">
                {["Nueva evaluación agendada", "Informe pendiente de aprobación", "Solicitud urgente PAP", "Curso vendido", "Certificado emitido"].map((n, i) => (
                  <label key={n} className="flex items-center justify-between rounded-xl border border-slate-100 p-3.5">
                    <span className="text-sm font-medium text-slate-700">{n}</span>
                    <input type="checkbox" defaultChecked={i !== 3} className="h-5 w-5 accent-brand-600" />
                  </label>
                ))}
              </div>
              <Guardar onClick={() => toast({ title: "Preferencias guardadas" })} />
            </SectionCard>
          )}

          {["informes", "agenda", "test", "certificados"].includes(activa) && (
            <SectionCard title={secciones.find((s) => s.id === activa)?.label}>
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400"><Icon name={secciones.find((s) => s.id === activa)!.icon} className="h-7 w-7" /></div>
                <p className="mt-4 text-sm font-medium text-slate-600">Configuración de {secciones.find((s) => s.id === activa)?.label.toLowerCase()}</p>
                <p className="mt-1 max-w-sm text-sm text-slate-400">Sección de configuración con parámetros editables (vista de demostración).</p>
                <Guardar onClick={() => toast({ title: "Configuración guardada" })} />
              </div>
            </SectionCard>
          )}
        </div>
      </div>
    </div>
  );
}

function Guardar({ onClick }: { onClick: () => void }) {
  return (
    <div className="mt-5 flex justify-end">
      <button onClick={onClick} className="btn-primary"><Icon name="check" className="h-4 w-4" /> Guardar cambios</button>
    </div>
  );
}
