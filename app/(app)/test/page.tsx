"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui/PageHeader";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { tests, candidatos } from "@/lib/data";

export default function TestCatalogoPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [asignar, setAsignar] = useState<string | null>(null);

  return (
    <div>
      <PageHeader
        title="Test Psicológicos"
        subtitle="Catálogo interno de instrumentos disponibles"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Test Psicológicos" }]}
        actions={<Link href="/test/constructor" className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Crear test</Link>}
      />

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tests.map((t) => (
          <div key={t.id} className="card flex flex-col p-5">
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600"><Icon name="flask" className="h-5 w-5" /></div>
              <span className={`rounded-full px-2.5 py-1 text-xs font-medium ring-1 ring-inset ${t.activo ? "bg-emerald-50 text-emerald-700 ring-emerald-200" : "bg-slate-100 text-slate-500 ring-slate-200"}`}>{t.activo ? "Activo" : "Inactivo"}</span>
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{t.nombre}</h3>
            <p className="mt-1.5 flex-1 text-sm text-slate-500">{t.descripcion}</p>
            <div className="mt-4 flex gap-4 text-xs text-slate-500">
              <span className="flex items-center gap-1"><Icon name="clock" className="h-3.5 w-3.5" /> {t.tiempo}</span>
              <span className="flex items-center gap-1"><Icon name="clipboard" className="h-3.5 w-3.5" /> {t.preguntas} preguntas</span>
            </div>
            <div className="mt-4 flex gap-2">
              <button onClick={() => router.push(`/test/${t.id}`)} className="btn-ghost flex-1"><Icon name="eye" className="h-4 w-4" /> Ver test</button>
              <button onClick={() => setAsignar(t.nombre)} className="btn-soft flex-1"><Icon name="send" className="h-4 w-4" /> Asignar</button>
            </div>
          </div>
        ))}
      </div>

      <Modal open={!!asignar} onClose={() => setAsignar(null)} title={`Asignar: ${asignar}`}
        footer={<>
          <button onClick={() => setAsignar(null)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Test asignado", description: "Se envió el link al candidato." }); setAsignar(null); }} className="btn-primary">Asignar test</button>
        </>}>
        <div className="space-y-4">
          <div><label className="label">Candidato</label><select className="input">{candidatos.map((c) => <option key={c.id}>{c.nombre}</option>)}</select></div>
          <div><label className="label">Fecha límite</label><input type="date" className="input" defaultValue="2026-06-20" /></div>
          <p className="text-xs text-slate-400">Se enviará un correo simulado al candidato con el enlace para realizar el test.</p>
        </div>
      </Modal>
    </div>
  );
}
