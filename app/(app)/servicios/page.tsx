"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon, IconName } from "@/components/ui/Icon";
import { servicios } from "@/lib/data";

const iconMap: Record<string, IconName> = {
  activity: "activity", stethoscope: "stethoscope", "heart-pulse": "heart", users: "users", "graduation-cap": "graduation",
};

export default function ServiciosPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [urgente, setUrgente] = useState(false);

  return (
    <div>
      <PageHeader
        title="Servicios de Salud Ocupacional"
        subtitle="Cartera de servicios para empresas"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Servicios" }]}
      />

      {/* Servicio urgente destacado */}
      <div className="mb-6 overflow-hidden rounded-2xl bg-gradient-to-br from-rose-600 to-rose-500 p-6 text-white sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur"><Icon name="alert" className="h-3.5 w-3.5" /> Servicio urgente</span>
            <h2 className="mt-3 text-2xl font-bold">Primeros Auxilios Psicológicos — 48 horas</h2>
            <p className="mt-1 text-rose-50">Intervención temprana ante accidentes o eventos críticos.</p>
          </div>
          <button onClick={() => setUrgente(true)} className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-rose-600">
            <Icon name="phone" className="h-4 w-4" /> Contactar ahora
          </button>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {servicios.map((s) => (
          <div key={s.id} className={`card flex flex-col p-6 ${s.urgente ? "ring-2 ring-rose-200" : ""}`}>
            <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${s.urgente ? "bg-rose-50 text-rose-600" : "bg-brand-50 text-brand-600"}`}>
              <Icon name={iconMap[s.icono] ?? "activity"} className="h-6 w-6" />
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{s.nombre}</h3>
            <p className="mt-1.5 flex-1 text-sm text-slate-500">{s.descripcion}</p>
            <div className="mt-3 space-y-1 text-xs text-slate-500">
              <p><strong>Para:</strong> {s.para}</p>
              <p><strong>Modalidad:</strong> {s.modalidad}</p>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => toast({ title: "Cotización solicitada", description: s.nombre })} className="btn-ghost flex-1 text-xs">Cotizar</button>
              {s.urgente
                ? <button onClick={() => setUrgente(true)} className="btn bg-rose-600 text-white hover:bg-rose-700 flex-1 text-xs"><Icon name="phone" className="h-3.5 w-3.5" /> Urgente</button>
                : <button onClick={() => toast({ title: "Contacto enviado", description: "Te contactaremos pronto.", tone: "info" })} className="btn-soft flex-1 text-xs">Contactar</button>}
            </div>
          </div>
        ))}
      </div>

      {/* Modal urgente */}
      <Modal open={urgente} onClose={() => setUrgente(false)} title="Solicitud urgente — Primeros Auxilios Psicológicos"
        footer={<>
          <button onClick={() => setUrgente(false)} className="btn-ghost">Cerrar</button>
          <button onClick={() => { toast({ title: "Solicitud urgente enviada", description: "Un especialista te contactará en minutos." }); setUrgente(false); }} className="btn bg-rose-600 text-white hover:bg-rose-700">Enviar solicitud</button>
        </>}>
        <div className="space-y-4">
          <div className="rounded-xl bg-rose-50 p-4 text-sm text-rose-700">
            <p className="font-semibold">Atención dentro de 48 horas posteriores al accidente.</p>
          </div>
          <div className="flex gap-3">
            <a href="tel:+56223456789" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white"><Icon name="phone" className="h-4 w-4" /> Llamar</a>
            <a href="https://wa.me/56912345678" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white"><Icon name="whatsapp" className="h-4 w-4" /> WhatsApp</a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label">Empresa</label><input className="input" /></div>
            <div><label className="label">Contacto</label><input className="input" /></div>
            <div><label className="label">Teléfono</label><input className="input" /></div>
            <div><label className="label">Fecha del accidente</label><input type="date" className="input" /></div>
            <div className="sm:col-span-2"><label className="label">Cantidad de personas afectadas</label><input type="number" className="input" placeholder="0" /></div>
          </div>
          <div><label className="label">Comentarios</label><textarea rows={3} className="input" placeholder="Describe brevemente la situación…" /></div>
        </div>
      </Modal>
    </div>
  );
}
