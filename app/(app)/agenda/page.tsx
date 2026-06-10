"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, FilterPill } from "@/components/ui/Misc";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { psicologos, empresas } from "@/lib/data";

const dias = ["Lun 9", "Mar 10", "Mié 11", "Jue 12", "Vie 13"];
const horas = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "15:00", "16:00"];

type Evento = { dia: number; hora: number; titulo: string; sub: string; color: string };
const eventos: Evento[] = [
  { dia: 0, hora: 1, titulo: "S. Cárcamo", sub: "DISC · V. Morales", color: "bg-brand-500" },
  { dia: 0, hora: 4, titulo: "Bloqueo", sub: "Reunión interna", color: "bg-slate-400" },
  { dia: 1, hora: 2, titulo: "F. Ortega", sub: "Liderazgo · J. Herrera", color: "bg-cyanx-500" },
  { dia: 2, hora: 0, titulo: "R. Maldonado", sub: "Competencias · F. Navarro", color: "bg-violetx-500" },
  { dia: 3, hora: 3, titulo: "C. Aravena", sub: "Personalidad · F. Navarro", color: "bg-emerald-500" },
  { dia: 4, hora: 5, titulo: "J. Núñez", sub: "DISC · J. Herrera", color: "bg-amber-500" },
];

export default function AgendaPage() {
  const { toast } = useToast();
  const [vista, setVista] = useState("Semana");
  const [nueva, setNueva] = useState(false);
  const [confirmada, setConfirmada] = useState(false);

  return (
    <div>
      <PageHeader
        title="Agenda"
        subtitle="Calendario de evaluaciones y disponibilidad de psicólogos"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Agenda" }]}
        actions={
          <>
            <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
              {["Semana", "Mes"].map((v) => (
                <button key={v} onClick={() => setVista(v)} className={`rounded-lg px-3 py-1.5 text-sm font-medium ${vista === v ? "bg-white text-slate-800 shadow-sm" : "text-slate-500"}`}>{v}</button>
              ))}
            </div>
            <button onClick={() => setNueva(true)} className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Nueva reserva</button>
          </>
        }
      />

      <div className="mb-5 flex flex-wrap gap-3">
        <select className="input max-w-[220px]"><option>Todos los psicólogos</option>{psicologos.map((p) => <option key={p.id}>{p.nombre}</option>)}</select>
        <select className="input max-w-[220px]"><option>Todas las empresas</option>{empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}</select>
      </div>

      <div className="grid gap-5 lg:grid-cols-4">
        {/* Calendario */}
        <SectionCard title="Junio 2026 — Semana actual" className="lg:col-span-3">
          <div className="overflow-x-auto">
            <div className="min-w-[640px]">
              <div className="grid grid-cols-[64px_repeat(5,1fr)] border-b border-slate-100 pb-2">
                <div />
                {dias.map((d) => <div key={d} className="text-center text-sm font-semibold text-slate-600">{d}</div>)}
              </div>
              {horas.map((h, hi) => (
                <div key={h} className="grid grid-cols-[64px_repeat(5,1fr)] border-b border-slate-50">
                  <div className="py-3 pr-2 text-right text-xs font-medium text-slate-400">{h}</div>
                  {dias.map((_, di) => {
                    const ev = eventos.find((e) => e.dia === di && e.hora === hi);
                    return (
                      <div key={di} className="min-h-[52px] border-l border-slate-50 p-1">
                        {ev && (
                          <button onClick={() => setNueva(true)} className={`h-full w-full rounded-lg ${ev.color} p-2 text-left text-white transition hover:opacity-90`}>
                            <p className="text-xs font-semibold leading-tight">{ev.titulo}</p>
                            <p className="text-[10px] opacity-90">{ev.sub}</p>
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </SectionCard>

        {/* Disponibilidad */}
        <SectionCard title="Disponibilidad psicólogos">
          <div className="space-y-3">
            {psicologos.map((p) => (
              <div key={p.id} className="flex items-center gap-3">
                <span className={`flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold text-white ${p.avatarColor}`}>{p.nombre.split(" ")[1]?.[0]}{p.nombre.split(" ")[2]?.[0]}</span>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-800">{p.nombre.replace("Ps. ", "")}</p>
                  <p className="text-xs text-slate-400">{p.especialidad}</p>
                </div>
                <span className={`h-2.5 w-2.5 rounded-full ${p.estado === "Activo" ? "bg-emerald-500" : p.estado === "Vacaciones" ? "bg-violetx-500" : "bg-amber-500"}`} title={p.estado} />
              </div>
            ))}
          </div>
          <div className="mt-5 space-y-2 border-t border-slate-100 pt-4">
            <button onClick={() => toast({ title: "Configuración de horarios", description: "Vista de disponibilidad por psicólogo.", tone: "info" })} className="btn-ghost w-full justify-start text-sm"><Icon name="clock" className="h-4 w-4" /> Configurar horarios</button>
            <button onClick={() => toast({ title: "Bloqueo registrado", description: "Horario bloqueado correctamente." })} className="btn-ghost w-full justify-start text-sm"><Icon name="x" className="h-4 w-4" /> Bloquear horario</button>
            <button onClick={() => toast({ title: "Ausencia registrada", description: "Vacaciones / ausencia agregada." })} className="btn-ghost w-full justify-start text-sm"><Icon name="calendar" className="h-4 w-4" /> Registrar ausencia</button>
          </div>
        </SectionCard>
      </div>

      {/* Modal nueva reserva */}
      <Modal open={nueva} onClose={() => setNueva(false)} title="Nueva reserva"
        footer={<>
          <button onClick={() => setNueva(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { setNueva(false); setConfirmada(true); }} className="btn-primary">Reservar</button>
        </>}>
        <div className="grid gap-4 sm:grid-cols-2">
          <div><label className="label">Candidato</label><input className="input" placeholder="Nombre" /></div>
          <div><label className="label">Empresa</label><select className="input">{empresas.map((e) => <option key={e.id}>{e.nombre}</option>)}</select></div>
          <div><label className="label">Psicólogo</label><select className="input">{psicologos.map((p) => <option key={p.id}>{p.nombre}</option>)}</select></div>
          <div><label className="label">Test</label><select className="input"><option>Test DISC</option><option>Competencias</option><option>Liderazgo</option></select></div>
          <div><label className="label">Fecha</label><input type="date" className="input" defaultValue="2026-06-15" /></div>
          <div><label className="label">Hora</label><input type="time" className="input" defaultValue="10:00" /></div>
        </div>
      </Modal>

      {/* Confirmación */}
      <Modal open={confirmada} onClose={() => setConfirmada(false)} title="Reserva confirmada"
        footer={<button onClick={() => setConfirmada(false)} className="btn-primary">Entendido</button>}>
        <div className="space-y-3">
          <p className="text-sm text-slate-600">Se enviaron las siguientes notificaciones simuladas:</p>
          {[
            { ic: "mail", t: "Correo al candidato", d: "Link de entrevista + formulario de pre-evaluación + link a test psicológicos." },
            { ic: "building", t: "Correo a la empresa", d: "Notificación de la reserva con fecha y candidato." },
          ].map((x) => (
            <div key={x.t} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm"><Icon name={x.ic as any} className="h-4 w-4" /></span>
              <div><p className="text-sm font-semibold text-slate-800">{x.t}</p><p className="text-[13px] text-slate-500">{x.d}</p></div>
              <Icon name="check" className="ml-auto h-5 w-5 text-emerald-500" />
            </div>
          ))}
        </div>
      </Modal>
    </div>
  );
}
