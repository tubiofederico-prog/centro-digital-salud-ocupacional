"use client";

import React, { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Topbar } from "./Topbar";
import { Icon } from "@/components/ui/Icon";

export function DashboardShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  return (
    <div className="flex h-screen overflow-hidden bg-[#f6f8fc]">
      {/* Sidebar desktop */}
      <div className="hidden lg:block">
        <Sidebar />
      </div>

      {/* Sidebar mobile */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 h-full">
            <Sidebar onNavigate={() => setMobileOpen(false)} />
          </div>
        </div>
      )}

      <div className="flex flex-1 flex-col overflow-hidden">
        <Topbar onMenu={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">{children}</div>
        </main>
      </div>
    </div>
  );
}

// Botón con icono reutilizable para acciones de tabla
export function IconButton({
  icon,
  label,
  onClick,
  tone = "default",
}: {
  icon: any;
  label: string;
  onClick?: () => void;
  tone?: "default" | "primary" | "danger";
}) {
  const tones = {
    default: "text-slate-500 hover:bg-slate-100",
    primary: "text-brand-600 hover:bg-brand-50",
    danger: "text-rose-500 hover:bg-rose-50",
  };
  return (
    <button onClick={onClick} title={label} className={`rounded-lg p-2 transition ${tones[tone]}`}>
      <Icon name={icon} className="h-4 w-4" />
    </button>
  );
}
