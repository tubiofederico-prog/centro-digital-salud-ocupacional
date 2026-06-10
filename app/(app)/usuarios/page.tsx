"use client";

import React, { useState } from "react";
import { PageHeader } from "@/components/ui/PageHeader";
import { SectionCard, FilterPill } from "@/components/ui/Misc";
import { DataTable, Column } from "@/components/ui/DataTable";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { Icon } from "@/components/ui/Icon";
import { usuarios, roles, permisosModulos } from "@/lib/data";

const permisosAcciones = ["Acceso", "Crear", "Editar", "Revisar", "Aprobar", "Descargar", "Comprar"];

export default function UsuariosPage() {
  const { toast } = useToast();
  const [rolFiltro, setRolFiltro] = useState("Todos");
  const [nuevo, setNuevo] = useState(false);

  const data = usuarios.filter((u) => rolFiltro === "Todos" || u.rol === rolFiltro);

  const cols: Column<(typeof usuarios)[0]>[] = [
    { key: "nombre", header: "Usuario", render: (r) => (
      <div className="flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-brand-500 to-violetx-500 text-xs font-bold text-white">{r.nombre.split(" ").map((n) => n[0]).slice(0, 2).join("")}</span>
        <div><p className="font-medium text-slate-800">{r.nombre}</p><p className="text-xs text-slate-400">{r.email}</p></div>
      </div>
    ) },
    { key: "rol", header: "Rol", render: (r) => <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600">{r.rol}</span> },
    { key: "ultimoAcceso", header: "Último acceso", render: (r) => <span className="text-slate-500">{r.ultimoAcceso}</span> },
    { key: "estado", header: "Estado", render: (r) => <StatusBadge status={r.estado} /> },
  ];

  return (
    <div>
      <PageHeader
        title="Usuarios y Roles"
        subtitle="Gestión de accesos y permisos del sistema"
        breadcrumb={[{ label: "Inicio", href: "/dashboard" }, { label: "Usuarios y Roles" }]}
        actions={<button onClick={() => setNuevo(true)} className="btn-primary"><Icon name="plus" className="h-4 w-4" /> Nuevo usuario</button>}
      />

      <div className="mb-5 flex flex-wrap gap-2">
        <FilterPill active={rolFiltro === "Todos"} onClick={() => setRolFiltro("Todos")}>Todos</FilterPill>
        {roles.map((r) => <FilterPill key={r} active={rolFiltro === r} onClick={() => setRolFiltro(r)}>{r}</FilterPill>)}
      </div>

      <div className="grid gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <DataTable columns={cols} data={data} />
        </div>

        <SectionCard title="Matriz de permisos — Psicólogo evaluador">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="text-slate-400">
                  <th className="pb-2 font-semibold">Módulo</th>
                  {permisosAcciones.slice(0, 4).map((a) => <th key={a} className="pb-2 text-center font-semibold">{a}</th>)}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {permisosModulos.map((m, mi) => (
                  <tr key={m}>
                    <td className="py-2 font-medium text-slate-700">{m}</td>
                    {permisosAcciones.slice(0, 4).map((a, ai) => (
                      <td key={a} className="py-2 text-center">
                        {(mi + ai) % 3 !== 0
                          ? <Icon name="check" className="mx-auto h-4 w-4 text-emerald-500" />
                          : <Icon name="x" className="mx-auto h-4 w-4 text-slate-200" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button onClick={() => toast({ title: "Permisos guardados" })} className="btn-soft mt-4 w-full"><Icon name="shield" className="h-4 w-4" /> Guardar permisos</button>
        </SectionCard>
      </div>

      <Modal open={nuevo} onClose={() => setNuevo(false)} title="Nuevo usuario"
        footer={<>
          <button onClick={() => setNuevo(false)} className="btn-ghost">Cancelar</button>
          <button onClick={() => { toast({ title: "Usuario creado", description: "Credenciales enviadas por correo." }); setNuevo(false); }} className="btn-primary">Crear usuario</button>
        </>}>
        <div className="space-y-4">
          <div><label className="label">Nombre completo</label><input className="input" /></div>
          <div><label className="label">Email</label><input type="email" className="input" /></div>
          <div><label className="label">Rol</label><select className="input">{roles.map((r) => <option key={r}>{r}</option>)}</select></div>
        </div>
      </Modal>
    </div>
  );
}
