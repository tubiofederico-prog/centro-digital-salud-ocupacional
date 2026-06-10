"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Icon, IconName } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { useToast } from "@/components/ui/Toast";
import { cursos, productosMarketplace, clp } from "@/lib/data";

const servicios: { icon: IconName; titulo: string; desc: string }[] = [
  { icon: "clipboard", titulo: "Evaluaciones psicolaborales", desc: "Procesos de selección con test validados e informes automáticos." },
  { icon: "chart", titulo: "Evaluación de desempeño", desc: "Procesos 90°, 180° y 360° con reportes ejecutivos." },
  { icon: "graduation", titulo: "Capacitaciones", desc: "Cursos en vivo con certificación verificable." },
  { icon: "flask", titulo: "Test psicológicos", desc: "Catálogo digital aplicable en línea con baremos actualizados." },
  { icon: "activity", titulo: "Oximetrías", desc: "Mediciones para faenas en altura geográfica." },
  { icon: "stethoscope", titulo: "EMPA / Exámenes preventivos", desc: "Baterías ocupacionales y exámenes del adulto." },
  { icon: "heart", titulo: "Primeros auxilios psicológicos", desc: "Intervención temprana dentro de 48 h post-accidente." },
];

const beneficios: { icon: IconName; titulo: string; desc: string }[] = [
  { icon: "sparkles", titulo: "Automatización de test", desc: "Aplicación, corrección y puntuación automática de instrumentos." },
  { icon: "layers", titulo: "Menos carga operativa", desc: "Flujos digitales que reemplazan planillas y correos manuales." },
  { icon: "portal", titulo: "Portal para empresas", desc: "Tus clientes acceden a resultados e informes en tiempo real." },
  { icon: "file", titulo: "Informes automáticos", desc: "Generación de informes profesionales en un clic." },
  { icon: "building", titulo: "Historial centralizado", desc: "Todo el ciclo de cada candidato en un solo lugar." },
  { icon: "shield", titulo: "Experiencia profesional", desc: "Imagen premium y confiable para tus clientes B2B." },
];

export default function LandingPage() {
  const { toast } = useToast();
  const [urgente, setUrgente] = useState(false);
  const [contactoOk, setContactoOk] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      {/* NAV */}
      <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/85 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white">
              <Icon name="heart" className="h-5 w-5" />
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-slate-900">Centro Digital</p>
              <p className="text-[11px] font-medium text-slate-400">Salud Ocupacional</p>
            </div>
          </div>
          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#servicios" className="hover:text-slate-900">Servicios</a>
            <a href="#beneficios" className="hover:text-slate-900">Beneficios</a>
            <a href="#capacitaciones" className="hover:text-slate-900">Capacitaciones</a>
            <a href="#marketplace" className="hover:text-slate-900">Marketplace</a>
            <a href="#contacto" className="hover:text-slate-900">Contacto</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link href="/dashboard" className="btn-ghost hidden sm:inline-flex">Ingresar al portal</Link>
            <a href="#contacto" className="btn-primary">Solicitar demo</a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="gradient-mesh relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
          <div className="flex flex-col justify-center">
            <span className="mb-5 inline-flex w-fit items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-semibold text-brand-700 ring-1 ring-brand-100">
              <Icon name="sparkles" className="h-3.5 w-3.5" /> Plataforma SaaS para salud ocupacional
            </span>
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
              Plataforma integral para <span className="bg-gradient-to-r from-brand-600 to-cyanx-500 bg-clip-text text-transparent">salud ocupacional</span> y gestión de personas
            </h1>
            <p className="mt-5 max-w-lg text-lg text-slate-600">
              Automatiza evaluaciones psicolaborales, capacitaciones y servicios de recursos humanos
              en un solo centro digital. Menos carga operativa, más profesionalismo.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#contacto" className="btn-primary px-6 py-3 text-base">
                Solicitar demo <Icon name="arrowRight" className="h-4 w-4" />
              </a>
              <Link href="/dashboard" className="btn-ghost px-6 py-3 text-base">
                Ingresar al portal
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-8 text-sm text-slate-500">
              <div><span className="block text-2xl font-bold text-slate-900">+12.000</span> evaluaciones gestionadas</div>
              <div><span className="block text-2xl font-bold text-slate-900">98%</span> satisfacción cliente</div>
              <div><span className="block text-2xl font-bold text-slate-900">48h</span> respuesta urgente PAP</div>
            </div>
          </div>

          {/* Mockup dashboard */}
          <div className="relative flex items-center justify-center">
            <div className="w-full max-w-md rotate-1 rounded-2xl border border-slate-200 bg-white p-4 shadow-soft">
              <div className="mb-3 flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="ml-3 text-xs font-medium text-slate-400">Centro Digital · Dashboard</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[["48", "Agendadas"], ["23", "Test"], ["32", "Empresas"]].map(([v, l]) => (
                  <div key={l} className="rounded-xl bg-slate-50 p-3">
                    <p className="text-xl font-bold text-slate-900">{v}</p>
                    <p className="text-[11px] text-slate-500">{l}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 rounded-xl bg-slate-50 p-3">
                <p className="mb-2 text-[11px] font-medium text-slate-500">Evaluaciones por mes</p>
                <div className="flex h-24 items-end gap-1.5">
                  {[40, 60, 52, 80, 95, 70].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t bg-gradient-to-t from-brand-600 to-cyanx-400" style={{ height: `${h}%` }} />
                  ))}
                </div>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-emerald-50 p-3">
                <span className="text-xs font-medium text-emerald-700">Informe aprobado</span>
                <Icon name="checkCircle" className="h-4 w-4 text-emerald-600" />
              </div>
            </div>
            <div className="absolute -bottom-6 -left-2 w-44 -rotate-3 rounded-xl border border-slate-200 bg-white p-3 shadow-soft">
              <div className="flex items-center gap-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-violetx-400/10 text-violetx-600">
                  <Icon name="graduation" className="h-4 w-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-slate-800">Certificado emitido</p>
                  <p className="text-[10px] text-slate-400">Verificable por QR</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICIOS */}
      <section id="servicios" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Servicios" title="Todo el ciclo de salud ocupacional en una plataforma" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {servicios.map((s) => (
            <div key={s.titulo} className="card group p-6 transition hover:-translate-y-1 hover:shadow-soft">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
                <Icon name={s.icon} className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.titulo}</h3>
              <p className="mt-1.5 text-sm text-slate-500">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFICIOS */}
      <section id="beneficios" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Beneficios" title="Diseñado para escalar tu operación" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {beneficios.map((b) => (
              <div key={b.titulo} className="flex gap-4 rounded-2xl bg-white p-6 shadow-card">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-violetx-500 text-white">
                  <Icon name={b.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900">{b.titulo}</h3>
                  <p className="mt-1 text-sm text-slate-500">{b.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICIOS URGENTES */}
      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-rose-600 to-rose-500 p-10 text-white sm:p-14">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
              <Icon name="alert" className="h-3.5 w-3.5" /> Servicio urgente
            </span>
            <h2 className="mt-5 text-3xl font-bold sm:text-4xl">Primeros Auxilios Psicológicos en 48 horas</h2>
            <p className="mt-4 text-lg text-rose-50">
              Intervención psicológica temprana para equipos afectados por un accidente o evento crítico.
              Activamos atención dentro de las 48 horas posteriores al hecho.
            </p>
            <button onClick={() => setUrgente(true)} className="mt-7 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-rose-600 transition hover:bg-rose-50">
              <Icon name="phone" className="h-4 w-4" /> Contactar ahora
            </button>
          </div>
          <Icon name="heart" className="absolute -right-10 -top-10 h-64 w-64 text-white/10" />
        </div>
      </section>

      {/* MARKETPLACE */}
      <section id="marketplace" className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHead eyebrow="Marketplace para psicólogos" title="Compra test digitales y material original" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {productosMarketplace.slice(0, 3).map((p) => (
              <div key={p.id} className="card p-6">
                <div className="flex items-center justify-between">
                  <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ${p.tipo === "Digital" ? "bg-cyanx-500/10 text-cyanx-600" : "bg-violetx-400/10 text-violetx-600"}`}>{p.tipo}</span>
                  <Icon name={p.tipo === "Digital" ? "flask" : "store"} className="h-5 w-5 text-slate-300" />
                </div>
                <h3 className="mt-4 font-semibold text-slate-900">{p.nombre}</h3>
                <p className="mt-1.5 text-sm text-slate-500">{p.descripcion}</p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">
                    {p.paquetes ? `Desde ${clp(p.paquetes[0].precio)}` : clp(p.precio)}
                  </span>
                  <Link href="/marketplace" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Ver más →</Link>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/marketplace" className="btn-soft px-6 py-3">Ver marketplace completo</Link>
          </div>
        </div>
      </section>

      {/* CAPACITACIONES */}
      <section id="capacitaciones" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <SectionHead eyebrow="Capacitaciones" title="Cursos en vivo con certificación verificable" />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cursos.map((c) => (
            <div key={c.id} className="card flex flex-col overflow-hidden">
              <div className="flex h-28 items-center justify-center bg-gradient-to-br from-brand-500 to-cyanx-500 text-white">
                <Icon name="graduation" className="h-10 w-10" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-semibold text-slate-900">{c.nombre}</h3>
                <p className="mt-1 text-xs text-slate-500">{c.modalidad} · {c.duracion}</p>
                <p className="mt-3 text-lg font-bold text-slate-900">{clp(c.precio)}</p>
                <Link href="/capacitaciones" className="btn-ghost mt-4 w-full">Comprar online</Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-slate-500">
          <Icon name="qr" className="h-4 w-4" />
          ¿Tienes un certificado? <Link href="/verificar" className="font-semibold text-brand-600 hover:text-brand-700">Verifícalo aquí →</Link>
        </div>
      </section>

      {/* CONTACTO */}
      <section id="contacto" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <SectionHead eyebrow="Contacto" title="Solicita una demostración" align="left" />
            <p className="text-slate-600">
              Cuéntanos sobre tu empresa y el servicio que necesitas. Te contactaremos para
              coordinar una demo personalizada de la plataforma.
            </p>
            <div className="mt-8 space-y-4">
              {[["phone", "+56 2 2345 6789"], ["mail", "contacto@cdso.cl"], ["building", "Av. Apoquindo 4500, Santiago"]].map(([ic, tx]) => (
                <div key={tx} className="flex items-center gap-3 text-slate-700">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                    <Icon name={ic as IconName} className="h-5 w-5" />
                  </span>
                  <span className="text-sm font-medium">{tx}</span>
                </div>
              ))}
            </div>
          </div>
          <form
            onSubmit={(e) => { e.preventDefault(); setContactoOk(true); }}
            className="card space-y-4 p-6 sm:p-8"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Empresa</label><input required className="input" placeholder="Minera Cerro Andino" /></div>
              <div><label className="label">Nombre</label><input required className="input" placeholder="Tu nombre" /></div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div><label className="label">Email</label><input required type="email" className="input" placeholder="tu@empresa.cl" /></div>
              <div><label className="label">Teléfono</label><input className="input" placeholder="+56 9 ..." /></div>
            </div>
            <div>
              <label className="label">Servicio de interés</label>
              <select className="input">
                <option>Evaluaciones psicolaborales</option>
                <option>Evaluación de desempeño</option>
                <option>Capacitaciones</option>
                <option>Primeros auxilios psicológicos</option>
                <option>Marketplace de test</option>
              </select>
            </div>
            <div><label className="label">Mensaje</label><textarea rows={4} className="input" placeholder="Cuéntanos qué necesitas…" /></div>
            <button type="submit" className="btn-primary w-full py-3">Enviar solicitud</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-100 bg-white py-10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-600 to-cyanx-500 text-white">
              <Icon name="heart" className="h-4 w-4" />
            </div>
            <span className="text-sm font-semibold text-slate-700">Centro Digital de Salud Ocupacional</span>
          </div>
          <p className="text-sm text-slate-400">© 2026 · Prototipo visual de demostración</p>
          <Link href="/dashboard" className="text-sm font-semibold text-brand-600 hover:text-brand-700">Ingresar al portal →</Link>
        </div>
      </footer>

      {/* MODAL URGENTE */}
      <Modal
        open={urgente}
        onClose={() => setUrgente(false)}
        title="Primeros Auxilios Psicológicos — Urgente"
        size="md"
        footer={
          <>
            <button onClick={() => setUrgente(false)} className="btn-ghost">Cerrar</button>
            <button onClick={() => { toast({ title: "Solicitud enviada", description: "Un especialista te contactará en minutos." }); setUrgente(false); }} className="btn-primary">Enviar solicitud</button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="flex gap-3">
            <a href="tel:+56223456789" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-brand-600 py-3 text-sm font-semibold text-white">
              <Icon name="phone" className="h-4 w-4" /> Llamar ahora
            </a>
            <a href="https://wa.me/56912345678" className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-500 py-3 text-sm font-semibold text-white">
              <Icon name="whatsapp" className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div><label className="label">Empresa</label><input className="input" placeholder="Empresa" /></div>
            <div><label className="label">Contacto</label><input className="input" placeholder="Nombre" /></div>
            <div><label className="label">Teléfono</label><input className="input" placeholder="+56 9 ..." /></div>
            <div><label className="label">Personas afectadas</label><input type="number" className="input" placeholder="0" /></div>
          </div>
          <div><label className="label">Comentarios</label><textarea rows={3} className="input" placeholder="Describe brevemente la situación…" /></div>
        </div>
      </Modal>

      {/* MODAL CONTACTO OK */}
      <Modal open={contactoOk} onClose={() => setContactoOk(false)} size="sm">
        <div className="flex flex-col items-center py-4 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <Icon name="checkCircle" className="h-8 w-8" />
          </div>
          <h3 className="mt-5 text-xl font-bold text-slate-900">¡Solicitud enviada!</h3>
          <p className="mt-2 text-sm text-slate-500">
            Gracias por tu interés. Nuestro equipo comercial te contactará dentro de las próximas 24 horas
            para coordinar tu demostración.
          </p>
          <button onClick={() => setContactoOk(false)} className="btn-primary mt-6 w-full">Entendido</button>
        </div>
      </Modal>
    </div>
  );
}

function SectionHead({ eyebrow, title, align = "center" }: { eyebrow: string; title: string; align?: "center" | "left" }) {
  return (
    <div className={`mb-10 ${align === "center" ? "text-center" : ""}`}>
      <span className="text-sm font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</span>
      <h2 className={`mt-2 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl ${align === "center" ? "mx-auto max-w-2xl" : "max-w-xl"}`}>{title}</h2>
    </div>
  );
}
