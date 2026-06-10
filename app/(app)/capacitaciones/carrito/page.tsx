"use client";

import React, { useState } from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, Field, Stepper } from "@/components/ui/Misc";
import { Icon } from "@/components/ui/Icon";
import { cursos, clp } from "@/lib/data";

export default function CarritoPage() {
  const [step, setStep] = useState(0);
  const [participantes, setParticipantes] = useState(5);
  const curso = cursos[1]; // Primeros Auxilios Psicológicos
  const total = curso.precio * participantes;

  return (
    <div>
      <PageHeader title="Carrito de compras" breadcrumb={[{ label: "Capacitaciones", href: "/capacitaciones" }, { label: "Carrito" }]} />

      <div className="mx-auto max-w-3xl">
        <div className="mb-6"><Stepper steps={["Carrito", "Pago", "Confirmación"]} current={step} /></div>

        {step === 0 && (
          <div className="space-y-5">
            <SectionCard title="Resumen del pedido">
              <div className="flex items-center gap-4 rounded-xl border border-slate-100 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-cyanx-500 text-white"><Icon name="graduation" className="h-6 w-6" /></div>
                <div className="flex-1">
                  <p className="font-medium text-slate-800">{curso.nombre}</p>
                  <p className="text-xs text-slate-400">{curso.modalidad} · {curso.fecha}</p>
                </div>
                <p className="font-semibold text-slate-800">{clp(curso.precio)}</p>
              </div>
              <div className="mt-4 flex items-center justify-between">
                <Field label="Cantidad de participantes">
                  <div className="flex items-center gap-2">
                    <button onClick={() => setParticipantes((p) => Math.max(1, p - 1))} className="btn-ghost h-9 w-9 p-0">−</button>
                    <span className="w-10 text-center text-lg font-semibold">{participantes}</span>
                    <button onClick={() => setParticipantes((p) => p + 1)} className="btn-ghost h-9 w-9 p-0">+</button>
                  </div>
                </Field>
              </div>
            </SectionCard>
            <div className="card flex items-center justify-between p-5">
              <span className="text-lg font-semibold text-slate-800">Total</span>
              <span className="text-2xl font-bold text-slate-900">{clp(total)}</span>
            </div>
            <div className="flex justify-end gap-3">
              <Link href="/capacitaciones" className="btn-ghost">Seguir comprando</Link>
              <button onClick={() => setStep(1)} className="btn-primary">Continuar al pago <Icon name="arrowRight" className="h-4 w-4" /></button>
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="space-y-5">
            <SectionCard title="Datos del comprador">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Empresa"><input className="input" defaultValue="Minera Cerro Andino S.A." /></Field>
                <Field label="Contacto"><input className="input" defaultValue="Rodrigo Salinas" /></Field>
                <Field label="Email"><input className="input" defaultValue="rsalinas@cerroandino.cl" /></Field>
                <Field label="Teléfono"><input className="input" defaultValue="+56 9 8123 4567" /></Field>
              </div>
            </SectionCard>
            <SectionCard title="Medio de pago">
              <div className="grid gap-3 sm:grid-cols-3">
                {["Tarjeta de crédito", "Transferencia", "Orden de compra"].map((m, i) => (
                  <label key={m} className={`flex cursor-pointer items-center gap-2 rounded-xl border p-3.5 text-sm font-medium ${i === 0 ? "border-brand-500 bg-brand-50 text-brand-700" : "border-slate-200 text-slate-600"}`}>
                    <input type="radio" name="pago" defaultChecked={i === 0} /> {m}
                  </label>
                ))}
              </div>
              <div className="mt-4 grid gap-4 sm:grid-cols-2">
                <Field label="Número de tarjeta"><input className="input" placeholder="4242 4242 4242 4242" /></Field>
                <Field label="Vencimiento"><input className="input" placeholder="12/28" /></Field>
              </div>
            </SectionCard>
            <div className="card flex items-center justify-between p-5">
              <span className="text-lg font-semibold text-slate-800">Total a pagar</span>
              <span className="text-2xl font-bold text-slate-900">{clp(total)}</span>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setStep(0)} className="btn-ghost">Volver</button>
              <button onClick={() => setStep(2)} className="btn-primary"><Icon name="check" className="h-4 w-4" /> Pagar {clp(total)}</button>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <SectionCard>
              <div className="flex flex-col items-center py-4 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="checkCircle" className="h-8 w-8" /></div>
                <h2 className="mt-5 text-2xl font-bold text-slate-900">¡Pago exitoso!</h2>
                <p className="mt-2 text-slate-500">Tu compra se procesó correctamente. Comprobante N° CDSO-2026-04821</p>
              </div>
            </SectionCard>

            <SectionCard title="Matriculación automática">
              <div className="space-y-3">
                {[
                  { ic: "user", t: `${participantes} usuarios creados`, d: "Cuentas generadas para cada participante." },
                  { ic: "mail", t: "Credenciales enviadas", d: "Cada participante recibió su acceso por correo." },
                  { ic: "graduation", t: "Curso asignado", d: curso.nombre },
                  { ic: "video", t: "Acceso al aula virtual habilitado", d: "Listos para la primera sesión en vivo." },
                ].map((x) => (
                  <div key={x.t} className="flex items-start gap-3 rounded-xl bg-slate-50 p-4">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-white text-brand-600 shadow-sm"><Icon name={x.ic as any} className="h-4 w-4" /></span>
                    <div><p className="text-sm font-semibold text-slate-800">{x.t}</p><p className="text-[13px] text-slate-500">{x.d}</p></div>
                    <Icon name="check" className="ml-auto h-5 w-5 text-emerald-500" />
                  </div>
                ))}
              </div>
              <div className="mt-5 flex justify-center gap-3">
                <Link href="/capacitaciones" className="btn-ghost">Volver al catálogo</Link>
                <Link href="/aula" className="btn-primary"><Icon name="video" className="h-4 w-4" /> Ir al aula virtual</Link>
              </div>
            </SectionCard>
          </div>
        )}
      </div>
    </div>
  );
}
