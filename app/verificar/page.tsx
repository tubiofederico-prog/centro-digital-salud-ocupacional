"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function VerificarPage() {
  const [codigo, setCodigo] = useState("");
  const [resultado, setResultado] = useState<null | "valido" | "invalido">(null);

  const verificar = () => {
    if (!codigo.trim()) return;
    // Mock: cualquier código que empiece con "CDSO" es válido
    setResultado(codigo.toUpperCase().startsWith("CDSO") ? "valido" : "invalido");
  };

  return (
    <div className="gradient-mesh flex min-h-screen flex-col">
      <header className="border-b border-slate-100 bg-white/80 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4 sm:px-6">
          <Link href="/" className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white">
              <Icon name="heart" className="h-4 w-4" />
            </div>
            <span className="text-sm font-bold text-slate-900">Centro Digital de Salud Ocupacional</span>
          </Link>
          <Link href="/" className="text-sm font-medium text-slate-500 hover:text-slate-800">← Volver al sitio</Link>
        </div>
      </header>

      <main className="flex flex-1 items-center justify-center px-4 py-16">
        <div className="w-full max-w-lg">
          <div className="mb-8 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-soft">
              <Icon name="qr" className="h-8 w-8" />
            </div>
            <h1 className="mt-5 text-3xl font-bold tracking-tight text-slate-900">Verificación de certificados</h1>
            <p className="mt-2 text-slate-500">Ingresa el código del certificado o escanea el QR para validar su autenticidad.</p>
          </div>

          <div className="card p-6">
            <label className="label">Código de certificado</label>
            <div className="flex gap-3">
              <input
                value={codigo}
                onChange={(e) => setCodigo(e.target.value)}
                placeholder="Ej: CDSO-2026-04821"
                className="input"
              />
              <button onClick={verificar} className="btn-primary shrink-0">Verificar</button>
            </div>
            <p className="mt-2 text-xs text-slate-400">Prueba con un código que empiece por “CDSO”.</p>

            {resultado === "valido" && (
              <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 animate-rise">
                <div className="flex items-center gap-3">
                  <Icon name="checkCircle" className="h-7 w-7 text-emerald-600" />
                  <span className="text-lg font-bold text-emerald-700">Certificado válido</span>
                </div>
                <dl className="mt-4 space-y-2.5 text-sm">
                  {[
                    ["Alumno", "Tomás Espinoza Maldonado"],
                    ["Curso", "Primeros Auxilios Psicológicos"],
                    ["Fecha de emisión", "20 de mayo de 2026"],
                    ["Código", codigo.toUpperCase()],
                    ["Estado", "Vigente"],
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between border-b border-emerald-100/70 pb-2">
                      <dt className="text-emerald-700/70">{k}</dt>
                      <dd className="font-semibold text-emerald-800">{v}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            {resultado === "invalido" && (
              <div className="mt-6 flex items-center gap-3 rounded-2xl border border-rose-200 bg-rose-50 p-5 animate-rise">
                <Icon name="alert" className="h-7 w-7 text-rose-600" />
                <div>
                  <p className="font-bold text-rose-700">Certificado no encontrado</p>
                  <p className="text-sm text-rose-600/80">Verifica el código ingresado e inténtalo nuevamente.</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
