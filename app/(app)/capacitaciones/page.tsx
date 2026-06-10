"use client";

import React from "react";
import Link from "next/link";
import { PageHeader } from "@/components/ui/PageHeader";
import { Icon } from "@/components/ui/Icon";
import { cursos, clp } from "@/lib/data";

export default function CapacitacionesPage() {
  return (
    <div>
      <PageHeader
        title="Capacitaciones"
        subtitle="Catálogo de cursos en vivo con certificación"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Capacitaciones" }]}
        actions={<Link href="/capacitaciones/carrito" className="btn-ghost"><Icon name="cart" className="h-4 w-4" /> Ver carrito</Link>}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {cursos.map((c) => {
          const agotado = c.cuposDisponibles <= 5;
          return (
            <div key={c.id} className="card flex flex-col overflow-hidden">
              <div className="relative flex h-32 items-center justify-center bg-gradient-to-br from-brand-500 to-cyanx-500 text-white">
                <Icon name="graduation" className="h-12 w-12" />
                <span className="absolute right-3 top-3 rounded-full bg-white/20 px-2.5 py-1 text-xs font-semibold backdrop-blur">{c.categoria}</span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-slate-900">{c.nombre}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.modalidad} · {c.duracion}</p>
                <div className="mt-3 flex items-center gap-3 text-xs text-slate-500">
                  <span className="flex items-center gap-1"><Icon name="calendar" className="h-3.5 w-3.5" /> {c.fecha}</span>
                  <span className={`flex items-center gap-1 ${agotado ? "text-rose-600 font-semibold" : ""}`}><Icon name="users" className="h-3.5 w-3.5" /> {c.cuposDisponibles} cupos</span>
                </div>
                <p className="mt-4 text-xl font-bold text-slate-900">{clp(c.precio)}</p>
                <div className="mt-4 flex gap-2">
                  <Link href={`/capacitaciones/${c.id}`} className="btn-ghost flex-1"><Icon name="eye" className="h-4 w-4" /> Ver detalle</Link>
                  <Link href="/capacitaciones/carrito" className="btn-primary flex-1"><Icon name="cart" className="h-4 w-4" /> Comprar</Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
