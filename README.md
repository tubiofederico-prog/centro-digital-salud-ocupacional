# Centro Digital de Salud Ocupacional

Prototipo visual **B2B SaaS ultra premium** para una plataforma integral de salud ocupacional y gestión de personas.
100% visual — sin backend, sin base de datos, sin autenticación ni integraciones reales. Todo funciona con datos mock locales.

## Stack
- **Next.js 14** (App Router) + **TypeScript**
- **TailwindCSS** (design system propio, sin librerías de UI externas)
- Íconos y gráficos (barras, líneas, donut) en **SVG inline** — cero dependencias extra

## Cómo correrlo
```bash
npm install
npm run dev      # http://localhost:3000
```
Build de producción: `npm run build && npm start`

## Estructura
- `/` — **Landing pública comercial** (hero, servicios, beneficios, servicio urgente, marketplace, capacitaciones, contacto con modales).
- `/verificar` — Verificación pública de certificados (prueba con un código que empiece por `CDSO`).
- `/dashboard` y módulos internos (layout con sidebar + topbar + breadcrumbs).
- `/portal` — **Portal Empresa** (vista separada del cliente, con su propio layout).

### Módulos internos
| Ruta | Descripción |
|------|-------------|
| `/dashboard` | KPIs, gráficos, próximas evaluaciones, informes pendientes, actividad |
| `/evaluaciones` · `/evaluaciones/nueva` · `/evaluaciones/[id]` | Listado, alta con confirmación de correos simulados, detalle con acciones |
| `/agenda` | Calendario semanal, disponibilidad de psicólogos, reserva + confirmación |
| `/candidatos` · `/candidatos/[id]` | Listado y perfil con historial e informes |
| `/test` · `/test/constructor` · `/test/aplicar` · `/test/[id]` | Catálogo, constructor, aplicación paso a paso y resultados automáticos |
| `/informes` · `/informes/[id]` | Listado, editor visual y vista previa PDF mock |
| `/empresas` · `/empresas/[id]` | Cartera, detalle, usuarios, facturación mock |
| `/desempeno` | Procesos 90/180/360°, cuestionario y reporte de resultados |
| `/capacitaciones` · `/[id]` · `/carrito` | Catálogo, detalle, checkout y matriculación automática |
| `/aula` · `/[id]` · `/admin` | Aula virtual del alumno, curso (Zoom mock, material, foro), administración |
| `/marketplace` · `/[id]` | Test digitales (créditos) y material físico, checkout |
| `/servicios` | Servicios de salud ocupacional + flujo urgente PAP 48h |
| `/usuarios` | Usuarios, roles y matriz de permisos |
| `/configuracion` | Empresa, plantillas de correo/informe, branding, pagos, etc. |

## Flujos demo de extremo a extremo
1. **Evaluación → informe → portal:** `Evaluaciones › Nueva` → confirmación de correos → `Detalle` → `Generar informe` → `Aprobar/Enviar a empresa` → `Portal Empresa` descarga el PDF.
2. **Capacitación:** `Capacitaciones › Comprar` → carrito → pago → **matriculación automática** → `Aula Virtual` → certificado → `/verificar`.
3. **Marketplace:** `Marketplace` → comprar créditos de un test → aplicar a un evaluado.

## Componentes reutilizables (`components/ui`)
Sidebar, Topbar, KPI cards, DataTable, StatusBadge, Modal, Drawer, Field, EmptyState, Charts (Bar/Line/Donut/Progress), Timeline, Breadcrumb/PageHeader, Stepper, Toast, Course/Product cards, Report preview, Calendar mock.

> Todos los botones tienen acción: navegan, abren modal/drawer o muestran un toast. No hay botones muertos ni vistas incompletas.
