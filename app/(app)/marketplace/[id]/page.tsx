"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard } from "@/components/ui/Misc";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { findProducto, clp } from "@/lib/data";

export default function ProductoDetallePage() {
  const { id } = useParams<{ id: string }>();
  const { toast } = useToast();
  const p = findProducto(id);
  const [pkg, setPkg] = useState(0);
  const [checkout, setCheckout] = useState(false);
  const [pedido, setPedido] = useState(false);
  if (!p) return <div className="card p-8 text-center text-slate-500">Producto no encontrado.</div>;

  const esDigital = p.tipo === "Digital";

  return (
    <div>
      <PageHeader title={p.nombre} subtitle={p.categoria} breadcrumb={[{ label: "Marketplace", href: "/marketplace" }, { label: p.nombre }]} />

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="space-y-5 lg:col-span-2">
          <div className="card overflow-hidden">
            <div className={`flex h-52 items-center justify-center ${esDigital ? "bg-gradient-to-br from-cyanx-500 to-brand-500" : "bg-gradient-to-br from-violetx-500 to-brand-600"} text-white`}>
              <Icon name={esDigital ? "flask" : "store"} className="h-20 w-20" />
            </div>
            <div className="p-6">
              <h2 className="text-lg font-semibold text-slate-900">Descripción</h2>
              <p className="mt-2 text-sm text-slate-600">{p.descripcion}</p>
              <p className="mt-3 text-sm text-slate-600"><strong>Uso profesional:</strong> instrumento de aplicación exclusiva por profesionales acreditados.</p>
            </div>
          </div>

          {esDigital ? (
            <SectionCard title="Historial de aplicaciones">
              <div className="space-y-2.5">
                {["Sebastián Cárcamo · 12 jun", "Francisca Ortega · 10 jun", "Matías Fuentealba · 08 jun"].map((a) => (
                  <div key={a} className="flex items-center justify-between rounded-xl border border-slate-100 p-3">
                    <span className="text-sm text-slate-700">{a}</span>
                    <StatusBadge status="Finalizado" />
                  </div>
                ))}
              </div>
            </SectionCard>
          ) : (
            <SectionCard title="Galería">
              <div className="grid grid-cols-3 gap-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="flex aspect-square items-center justify-center rounded-xl bg-slate-100 text-slate-300"><Icon name="store" className="h-8 w-8" /></div>
                ))}
              </div>
            </SectionCard>
          )}
        </div>

        <div className="space-y-5">
          <SectionCard title={esDigital ? "Paquetes de uso" : "Compra"}>
            {esDigital && p.paquetes ? (
              <>
                <div className="space-y-2.5">
                  {p.paquetes.map((pk, i) => (
                    <button key={i} onClick={() => setPkg(i)} className={`flex w-full items-center justify-between rounded-xl border p-3.5 text-left transition ${pkg === i ? "border-brand-500 bg-brand-50" : "border-slate-200"}`}>
                      <div><p className="text-sm font-semibold text-slate-800">{pk.usos} usos</p><p className="text-xs text-slate-400">Vigencia {p.vigencia}</p></div>
                      <p className="font-bold text-slate-900">{clp(pk.precio)}</p>
                    </button>
                  ))}
                </div>
                <button onClick={() => setCheckout(true)} className="btn-primary mt-4 w-full"><Icon name="flask" className="h-4 w-4" /> Comprar créditos</button>
              </>
            ) : (
              <>
                <p className="text-3xl font-bold text-slate-900">{clp(p.precio)}</p>
                <p className="text-sm text-slate-400">Stock disponible: {p.stock}</p>
                <button onClick={() => setCheckout(true)} className="btn-primary mt-4 w-full"><Icon name="cart" className="h-4 w-4" /> Comprar</button>
              </>
            )}
          </SectionCard>
          {esDigital && (
            <SectionCard title="Aplicar test">
              <p className="text-sm text-slate-600">Usa tus créditos para aplicar este test a un nuevo evaluado.</p>
              <Link href="/test/aplicar" className="btn-soft mt-3 w-full"><Icon name="send" className="h-4 w-4" /> Aplicar a evaluado</Link>
            </SectionCard>
          )}
        </div>
      </div>

      {/* Checkout */}
      <Modal open={checkout} onClose={() => setCheckout(false)} title="Checkout"
        footer={<>
          <button onClick={() => setCheckout(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { setCheckout(false); setPedido(true); }} className="btn-primary"><Icon name="check" className="h-4 w-4" /> Pagar</button>
        </>}>
        <div className="space-y-4">
          <div className="flex items-center justify-between rounded-xl bg-slate-50 p-4">
            <span className="text-sm font-medium text-slate-700">{p.nombre}{esDigital && p.paquetes ? ` · ${p.paquetes[pkg].usos} usos` : ""}</span>
            <span className="font-bold text-slate-900">{esDigital && p.paquetes ? clp(p.paquetes[pkg].precio) : clp(p.precio)}</span>
          </div>
          <div><label className="label">Tarjeta</label><input className="input" placeholder="4242 4242 4242 4242" /></div>
          <div className="grid grid-cols-2 gap-4">
            <div><label className="label">Vencimiento</label><input className="input" placeholder="12/28" /></div>
            <div><label className="label">CVV</label><input className="input" placeholder="123" /></div>
          </div>
        </div>
      </Modal>

      {/* Pedido confirmado */}
      <Modal open={pedido} onClose={() => setPedido(false)} size="sm">
        <div className="flex flex-col items-center py-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600"><Icon name="checkCircle" className="h-8 w-8" /></div>
          <h3 className="mt-5 text-xl font-bold text-slate-900">¡Compra exitosa!</h3>
          <p className="mt-2 text-sm text-slate-500">{esDigital ? `Se acreditaron ${p.paquetes?.[pkg].usos} usos a tu cuenta.` : "Tu pedido fue confirmado y será despachado."}</p>
          {!esDigital && <div className="mt-3"><StatusBadge status="En revisión" /></div>}
          <button onClick={() => setPedido(false)} className="btn-primary mt-6 w-full">Entendido</button>
        </div>
      </Modal>
    </div>
  );
}
