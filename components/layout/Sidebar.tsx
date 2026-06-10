"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, IconName } from "@/components/ui/Icon";

const groups: { label: string; items: { href: string; label: string; icon: IconName }[] }[] = [
  {
    label: "Operación",
    items: [
      { href: "/dashboard", label: "Dashboard", icon: "grid" },
      { href: "/evaluaciones", label: "Evaluaciones Psicolaborales", icon: "clipboard" },
      { href: "/agenda", label: "Agenda", icon: "calendar" },
      { href: "/candidatos", label: "Candidatos", icon: "users" },
      { href: "/test", label: "Test Psicológicos", icon: "flask" },
      { href: "/informes", label: "Informes", icon: "file" },
    ],
  },
  {
    label: "Clientes",
    items: [
      { href: "/empresas", label: "Empresas Clientes", icon: "building" },
      { href: "/portal", label: "Portal Empresa", icon: "portal" },
      { href: "/desempeno", label: "Evaluación de Desempeño", icon: "chart" },
    ],
  },
  {
    label: "Formación & Comercial",
    items: [
      { href: "/capacitaciones", label: "Capacitaciones", icon: "graduation" },
      { href: "/aula", label: "Aula Virtual", icon: "video" },
      { href: "/marketplace", label: "Marketplace Psicólogos", icon: "store" },
      { href: "/servicios", label: "Servicios Salud Ocupacional", icon: "heart" },
    ],
  },
  {
    label: "Sistema",
    items: [
      { href: "/usuarios", label: "Usuarios y Roles", icon: "shield" },
      { href: "/configuracion", label: "Configuración", icon: "settings" },
    ],
  },
];

export function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <aside className="flex h-full w-72 flex-col border-r border-slate-200 bg-white">
      <Link href="/dashboard" className="flex items-center gap-3 px-6 py-5" onClick={onNavigate}>
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white shadow-sm">
          <Icon name="heart" className="h-5 w-5" />
        </div>
        <div className="leading-tight">
          <p className="text-sm font-bold text-slate-900">Centro Digital</p>
          <p className="text-[11px] font-medium text-slate-400">Salud Ocupacional</p>
        </div>
      </Link>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-2">
        {groups.map((g) => (
          <div key={g.label}>
            <p className="px-3 pb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              {g.label}
            </p>
            <div className="space-y-0.5">
              {g.items.map((it) => {
                const active = pathname === it.href || pathname.startsWith(it.href + "/");
                return (
                  <Link
                    key={it.href}
                    href={it.href}
                    onClick={onNavigate}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                      active
                        ? "bg-brand-50 text-brand-700"
                        : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                    }`}
                  >
                    <Icon name={it.icon} className={`h-[18px] w-[18px] ${active ? "text-brand-600" : "text-slate-400"}`} />
                    <span className="truncate">{it.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-slate-100 p-3">
        <Link
          href="/"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50"
        >
          <Icon name="logout" className="h-[18px] w-[18px] text-slate-400" />
          Salir al sitio público
        </Link>
      </div>
    </aside>
  );
}
