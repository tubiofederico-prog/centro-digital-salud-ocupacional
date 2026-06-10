"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { empresas, notificaciones } from "@/lib/data";

export function Topbar({ onMenu }: { onMenu?: () => void }) {
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [empresa, setEmpresa] = useState(empresas[0].nombre);
  const [showEmpresa, setShowEmpresa] = useState(false);
  const noLeidas = notificaciones.filter((n) => !n.leida).length;

  return (
    <header className="sticky top-0 z-40 flex h-16 items-center gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur sm:px-6">
      <button
        onClick={onMenu}
        className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
      >
        <Icon name="menu" className="h-5 w-5" />
      </button>

      {/* Buscador */}
      <div className="relative hidden flex-1 max-w-md sm:block">
        <Icon name="search" className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          placeholder="Buscar candidatos, empresas, informes…"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none transition focus:border-brand-400 focus:bg-white focus:ring-4 focus:ring-brand-500/10"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        {/* Selector de empresa */}
        <div className="relative hidden md:block">
          <button
            onClick={() => { setShowEmpresa((v) => !v); setShowNotif(false); setShowProfile(false); }}
            className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <Icon name="building" className="h-4 w-4 text-slate-400" />
            <span className="max-w-[160px] truncate">{empresa}</span>
            <Icon name="chevronDown" className="h-3.5 w-3.5 text-slate-400" />
          </button>
          {showEmpresa && (
            <div className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-1.5 shadow-soft">
              {empresas.map((e) => (
                <button
                  key={e.id}
                  onClick={() => { setEmpresa(e.nombre); setShowEmpresa(false); }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-slate-600 hover:bg-slate-50"
                >
                  <span className="h-2 w-2 rounded-full bg-brand-500" />
                  <span className="truncate">{e.nombre}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notificaciones */}
        <div className="relative">
          <button
            onClick={() => { setShowNotif((v) => !v); setShowProfile(false); setShowEmpresa(false); }}
            className="relative rounded-xl p-2.5 text-slate-500 hover:bg-slate-100"
          >
            <Icon name="bell" className="h-5 w-5" />
            {noLeidas > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {noLeidas}
              </span>
            )}
          </button>
          {showNotif && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-200 bg-white shadow-soft">
              <div className="border-b border-slate-100 px-4 py-3 text-sm font-semibold text-slate-800">
                Notificaciones
              </div>
              <div className="max-h-80 overflow-y-auto">
                {notificaciones.map((n) => (
                  <div key={n.id} className={`border-b border-slate-50 px-4 py-3 ${!n.leida ? "bg-brand-50/40" : ""}`}>
                    <p className="text-sm font-medium text-slate-800">{n.titulo}</p>
                    <p className="text-[13px] text-slate-500">{n.texto}</p>
                    <p className="mt-0.5 text-xs text-slate-400">{n.tiempo}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Perfil */}
        <div className="relative">
          <button
            onClick={() => { setShowProfile((v) => !v); setShowNotif(false); setShowEmpresa(false); }}
            className="flex items-center gap-2.5 rounded-xl p-1 pr-2 hover:bg-slate-100"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-600 to-violetx-500 text-sm font-bold text-white">
              CR
            </span>
            <span className="hidden text-left lg:block">
              <span className="block text-sm font-semibold leading-tight text-slate-800">Catalina Reyes</span>
              <span className="block text-xs text-slate-400">Super Admin</span>
            </span>
          </button>
          {showProfile && (
            <div className="absolute right-0 mt-2 w-56 rounded-xl border border-slate-200 bg-white p-1.5 shadow-soft">
              <Link href="/configuracion" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                <Icon name="settings" className="h-4 w-4 text-slate-400" /> Configuración
              </Link>
              <Link href="/usuarios" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                <Icon name="shield" className="h-4 w-4 text-slate-400" /> Usuarios y roles
              </Link>
              <Link href="/" className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-600 hover:bg-slate-50">
                <Icon name="logout" className="h-4 w-4 text-slate-400" /> Cerrar sesión
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
