"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, FilterPill, MiniStat } from "@/components/ui/Misc";
import { Icon } from "@/components/ui/Icon";
import { productosMarketplace, clp } from "@/lib/data";

const filtros = ["Todos", "Digital", "Físico", "Test laborales", "Test clínicos", "Material original"];

export default function MarketplacePage() {
  const router = useRouter();
  const [filtro, setFiltro] = useState("Todos");

  const data = productosMarketplace.filter((p) =>
    filtro === "Todos" || p.tipo === filtro || p.categoria === filtro
  );

  return (
    <div>
      <PageHeader
        title="Marketplace Psicólogos"
        subtitle="Test digitales y material psicológico original"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Marketplace" }]}
      />

      {/* Panel del psicólogo comprador */}
      <SectionCard title="Tu panel de psicólogo comprador" className="mb-6">
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          <MiniStat icon="flask" label="Créditos disponibles" value="18" />
          <MiniStat icon="store" label="Test comprados" value="3" />
          <MiniStat icon="clock" label="Próximo a vencer" value="Nov 2026" />
          <MiniStat icon="users" label="Aplicaciones realizadas" value="42" />
        </div>
      </SectionCard>

      <div className="mb-5 flex flex-wrap gap-2">
        {filtros.map((f) => <FilterPill key={f} active={filtro === f} onClick={() => setFiltro(f)}>{f}</FilterPill>)}
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.map((p) => (
          <div key={p.id} className="card flex flex-col overflow-hidden">
            <div className={`flex h-32 items-center justify-center ${p.tipo === "Digital" ? "bg-gradient-to-br from-cyanx-500 to-brand-500" : "bg-gradient-to-br from-violetx-500 to-brand-600"} text-white`}>
              <Icon name={p.tipo === "Digital" ? "flask" : "store"} className="h-12 w-12" />
            </div>
            <div className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between">
                <span className={`rounded-full px-2.5 py-1 text-xs font-medium ${p.tipo === "Digital" ? "bg-cyanx-500/10 text-cyanx-600" : "bg-violetx-400/10 text-violetx-600"}`}>{p.tipo}</span>
                {p.stock !== undefined && <span className="text-xs text-slate-400">Stock: {p.stock}</span>}
              </div>
              <h3 className="mt-3 font-semibold text-slate-900">{p.nombre}</h3>
              <p className="mt-1 flex-1 text-sm text-slate-500">{p.descripcion}</p>
              <p className="mt-3 text-lg font-bold text-slate-900">{p.paquetes ? `Desde ${clp(p.paquetes[0].precio)}` : clp(p.precio)}</p>
              <button onClick={() => router.push(`/marketplace/${p.id}`)} className="btn-primary mt-4 w-full">
                {p.tipo === "Digital" ? <><Icon name="flask" className="h-4 w-4" /> Comprar créditos</> : <><Icon name="cart" className="h-4 w-4" /> Comprar</>}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
