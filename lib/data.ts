// =====================================================================
// Centro Digital de Salud Ocupacional — Datos mock centralizados
// 100% visual. Nada de esto se conecta a un backend real.
// =====================================================================

export type Estado =
  | "Pendiente"
  | "En revisión"
  | "Aprobado"
  | "Finalizado"
  | "Observado"
  | "Agendado"
  | "Borrador"
  | "Enviado";

export type Resultado =
  | "Recomendable"
  | "Recomendable con observaciones"
  | "No recomendable"
  | "—";

export interface Empresa {
  id: string;
  nombre: string;
  rubro: string;
  contacto: string;
  email: string;
  telefono: string;
  evaluaciones: number;
  estado: "Activa" | "Inactiva" | "Prospecto";
  ultimaActividad: string;
  rut: string;
  ciudad: string;
  facturaMensual: number;
}

export interface Psicologo {
  id: string;
  nombre: string;
  especialidad: string;
  evaluacionesMes: number;
  estado: "Activo" | "Ausente" | "Vacaciones";
  email: string;
  avatarColor: string;
}

export interface Candidato {
  id: string;
  nombre: string;
  empresa: string;
  empresaId: string;
  cargo: string;
  psicologo: string;
  fecha: string;
  hora: string;
  estado: Estado;
  resultado: Resultado;
  email: string;
  telefono: string;
  rut: string;
  edad: number;
  tests: { nombre: string; estado: Estado }[];
}

export interface Informe {
  id: string;
  candidato: string;
  empresa: string;
  cargo: string;
  psicologo: string;
  fecha: string;
  estado: Estado;
  resultado: Resultado;
}

export interface Curso {
  id: string;
  nombre: string;
  modalidad: string;
  fecha: string;
  cupos: number;
  cuposDisponibles: number;
  precio: number;
  instructor: string;
  duracion: string;
  descripcion: string;
  temario: string[];
  categoria: string;
}

export interface TestPsicologico {
  id: string;
  nombre: string;
  descripcion: string;
  tiempo: string;
  preguntas: number;
  activo: boolean;
  categoria: string;
}

export interface ProductoMarketplace {
  id: string;
  nombre: string;
  tipo: "Digital" | "Físico";
  categoria: string;
  descripcion: string;
  precio: number;
  stock?: number;
  paquetes?: { usos: number; precio: number }[];
  vigencia?: string;
}

// ---------------------------------------------------------------------
// Empresas (mineras / proveedoras ficticias)
// ---------------------------------------------------------------------
export const empresas: Empresa[] = [
  { id: "e1", nombre: "Minera Cerro Andino S.A.", rubro: "Minería", contacto: "Rodrigo Salinas", email: "rsalinas@cerroandino.cl", telefono: "+56 9 8123 4567", evaluaciones: 184, estado: "Activa", ultimaActividad: "Hace 2 horas", rut: "76.123.456-7", ciudad: "Antofagasta", facturaMensual: 4850000 },
  { id: "e2", nombre: "Constructora Pacífico Ltda.", rubro: "Construcción", contacto: "María José Fuentes", email: "mjfuentes@pacifico.cl", telefono: "+56 9 7654 3210", evaluaciones: 96, estado: "Activa", ultimaActividad: "Ayer", rut: "77.987.654-3", ciudad: "Santiago", facturaMensual: 2100000 },
  { id: "e3", nombre: "Transportes Atacama SpA", rubro: "Logística", contacto: "Diego Carvajal", email: "dcarvajal@tatacama.cl", telefono: "+56 9 6543 2109", evaluaciones: 58, estado: "Activa", ultimaActividad: "Hace 3 días", rut: "78.456.123-9", ciudad: "Calama", facturaMensual: 1450000 },
  { id: "e4", nombre: "Energía Solar del Norte S.A.", rubro: "Energía", contacto: "Carolina Ríos", email: "crios@solarnorte.cl", telefono: "+56 9 5432 1098", evaluaciones: 42, estado: "Activa", ultimaActividad: "Hace 1 semana", rut: "76.789.012-1", ciudad: "Iquique", facturaMensual: 980000 },
  { id: "e5", nombre: "Servicios Industriales Quilpué", rubro: "Servicios", contacto: "Andrés Tapia", email: "atapia@siquilpue.cl", telefono: "+56 9 4321 0987", evaluaciones: 21, estado: "Prospecto", ultimaActividad: "Hace 2 semanas", rut: "77.345.678-2", ciudad: "Valparaíso", facturaMensual: 0 },
  { id: "e6", nombre: "Aguas Cordillera del Sur", rubro: "Sanitaria", contacto: "Paula Méndez", email: "pmendez@aguassur.cl", telefono: "+56 9 3210 9876", evaluaciones: 73, estado: "Activa", ultimaActividad: "Hace 5 horas", rut: "76.234.567-8", ciudad: "Rancagua", facturaMensual: 1720000 },
];

// ---------------------------------------------------------------------
// Psicólogos
// ---------------------------------------------------------------------
export const psicologos: Psicologo[] = [
  { id: "p1", nombre: "Ps. Valentina Morales", especialidad: "Selección y evaluación laboral", evaluacionesMes: 42, estado: "Activo", email: "vmorales@cdso.cl", avatarColor: "bg-brand-500" },
  { id: "p2", nombre: "Ps. Joaquín Herrera", especialidad: "Psicología organizacional", evaluacionesMes: 38, estado: "Activo", email: "jherrera@cdso.cl", avatarColor: "bg-cyanx-500" },
  { id: "p3", nombre: "Ps. Camila Soto", especialidad: "Riesgos psicosociales", evaluacionesMes: 29, estado: "Vacaciones", email: "csoto@cdso.cl", avatarColor: "bg-violetx-500" },
  { id: "p4", nombre: "Ps. Felipe Navarro", especialidad: "Evaluación de competencias", evaluacionesMes: 33, estado: "Activo", email: "fnavarro@cdso.cl", avatarColor: "bg-emerald-500" },
  { id: "p5", nombre: "Ps. Antonia Vega", especialidad: "Primeros auxilios psicológicos", evaluacionesMes: 18, estado: "Ausente", email: "avega@cdso.cl", avatarColor: "bg-amber-500" },
];

// ---------------------------------------------------------------------
// Candidatos / Evaluaciones psicolaborales
// ---------------------------------------------------------------------
export const candidatos: Candidato[] = [
  { id: "c1", nombre: "Sebastián Cárcamo Díaz", empresa: "Minera Cerro Andino S.A.", empresaId: "e1", cargo: "Operador de equipo pesado", psicologo: "Ps. Valentina Morales", fecha: "2026-06-12", hora: "09:30", estado: "Agendado", resultado: "—", email: "scarcamo@mail.com", telefono: "+56 9 1111 2222", rut: "18.234.567-8", edad: 34, tests: [{ nombre: "Test DISC", estado: "Pendiente" }, { nombre: "Competencias", estado: "Pendiente" }] },
  { id: "c2", nombre: "Francisca Ortega Vidal", empresa: "Constructora Pacífico Ltda.", empresaId: "e2", cargo: "Supervisora de obra", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-11", hora: "11:00", estado: "En revisión", resultado: "—", email: "fortega@mail.com", telefono: "+56 9 2222 3333", rut: "17.345.678-9", edad: 41, tests: [{ nombre: "Liderazgo", estado: "Finalizado" }, { nombre: "Test DISC", estado: "Finalizado" }] },
  { id: "c3", nombre: "Matías Fuentealba Rojas", empresa: "Transportes Atacama SpA", empresaId: "e3", cargo: "Conductor A4", psicologo: "Ps. Felipe Navarro", fecha: "2026-06-10", hora: "15:00", estado: "Finalizado", resultado: "Recomendable", email: "mfuentealba@mail.com", telefono: "+56 9 3333 4444", rut: "19.456.789-0", edad: 28, tests: [{ nombre: "Adaptación al cargo", estado: "Finalizado" }, { nombre: "Personalidad laboral", estado: "Finalizado" }] },
  { id: "c4", nombre: "Daniela Paredes Lillo", empresa: "Minera Cerro Andino S.A.", empresaId: "e1", cargo: "Prevencionista de riesgos", psicologo: "Ps. Valentina Morales", fecha: "2026-06-09", hora: "10:00", estado: "Finalizado", resultado: "Recomendable con observaciones", email: "dparedes@mail.com", telefono: "+56 9 4444 5555", rut: "16.567.890-1", edad: 37, tests: [{ nombre: "Competencias", estado: "Finalizado" }, { nombre: "Liderazgo", estado: "Finalizado" }] },
  { id: "c5", nombre: "Ignacio Bravo Mella", empresa: "Energía Solar del Norte S.A.", empresaId: "e4", cargo: "Técnico eléctrico", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-08", hora: "16:30", estado: "Observado", resultado: "No recomendable", email: "ibravo@mail.com", telefono: "+56 9 5555 6666", rut: "20.678.901-2", edad: 25, tests: [{ nombre: "Test DISC", estado: "Finalizado" }, { nombre: "Adaptación al cargo", estado: "Finalizado" }] },
  { id: "c6", nombre: "Constanza Aravena Pinto", empresa: "Aguas Cordillera del Sur", empresaId: "e6", cargo: "Analista de calidad", psicologo: "Ps. Felipe Navarro", fecha: "2026-06-13", hora: "12:00", estado: "Pendiente", resultado: "—", email: "caravena@mail.com", telefono: "+56 9 6666 7777", rut: "18.789.012-3", edad: 31, tests: [{ nombre: "Personalidad laboral", estado: "Pendiente" }] },
  { id: "c7", nombre: "Rodrigo Maldonado Soto", empresa: "Constructora Pacífico Ltda.", empresaId: "e2", cargo: "Jefe de bodega", psicologo: "Ps. Felipe Navarro", fecha: "2026-06-13", hora: "09:00", estado: "Agendado", resultado: "—", email: "rmaldonado@mail.com", telefono: "+56 9 7777 8888", rut: "15.890.123-4", edad: 45, tests: [{ nombre: "Competencias", estado: "Pendiente" }] },
  { id: "c8", nombre: "Javiera Núñez Cortés", empresa: "Transportes Atacama SpA", empresaId: "e3", cargo: "Asistente administrativa", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-07", hora: "14:00", estado: "Finalizado", resultado: "Recomendable", email: "jnunez@mail.com", telefono: "+56 9 8888 9999", rut: "19.901.234-5", edad: 29, tests: [{ nombre: "Test DISC", estado: "Finalizado" }] },
];

// ---------------------------------------------------------------------
// Informes
// ---------------------------------------------------------------------
export const informes: Informe[] = [
  { id: "i1", candidato: "Matías Fuentealba Rojas", empresa: "Transportes Atacama SpA", cargo: "Conductor A4", psicologo: "Ps. Felipe Navarro", fecha: "2026-06-10", estado: "Aprobado", resultado: "Recomendable" },
  { id: "i2", candidato: "Daniela Paredes Lillo", empresa: "Minera Cerro Andino S.A.", cargo: "Prevencionista de riesgos", psicologo: "Ps. Valentina Morales", fecha: "2026-06-09", estado: "En revisión", resultado: "Recomendable con observaciones" },
  { id: "i3", candidato: "Ignacio Bravo Mella", empresa: "Energía Solar del Norte S.A.", cargo: "Técnico eléctrico", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-08", estado: "Borrador", resultado: "No recomendable" },
  { id: "i4", candidato: "Javiera Núñez Cortés", empresa: "Transportes Atacama SpA", cargo: "Asistente administrativa", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-07", estado: "Enviado", resultado: "Recomendable" },
  { id: "i5", candidato: "Francisca Ortega Vidal", empresa: "Constructora Pacífico Ltda.", cargo: "Supervisora de obra", psicologo: "Ps. Joaquín Herrera", fecha: "2026-06-11", estado: "En revisión", resultado: "Recomendable" },
];

// ---------------------------------------------------------------------
// Test psicológicos (catálogo interno)
// ---------------------------------------------------------------------
export const tests: TestPsicologico[] = [
  { id: "t1", nombre: "Test DISC", descripcion: "Perfil conductual: Dominancia, Influencia, Estabilidad y Cumplimiento.", tiempo: "15 min", preguntas: 28, activo: true, categoria: "Conductual" },
  { id: "t2", nombre: "Test de Personalidad Laboral", descripcion: "Rasgos de personalidad aplicados al desempeño en el puesto.", tiempo: "25 min", preguntas: 60, activo: true, categoria: "Personalidad" },
  { id: "t3", nombre: "Test de Competencias", descripcion: "Evaluación de competencias clave según perfil de cargo.", tiempo: "20 min", preguntas: 40, activo: true, categoria: "Competencias" },
  { id: "t4", nombre: "Test de Liderazgo", descripcion: "Estilos de liderazgo y capacidad de gestión de equipos.", tiempo: "18 min", preguntas: 35, activo: true, categoria: "Liderazgo" },
  { id: "t5", nombre: "Test de Adaptación al Cargo", descripcion: "Ajuste persona-puesto y proyección de adaptación.", tiempo: "12 min", preguntas: 24, activo: false, categoria: "Ajuste" },
];

// ---------------------------------------------------------------------
// Cursos / Capacitaciones
// ---------------------------------------------------------------------
export const cursos: Curso[] = [
  { id: "cur1", nombre: "Herramientas de Liderazgo", modalidad: "En vivo (Zoom)", fecha: "2026-06-25", cupos: 30, cuposDisponibles: 8, precio: 145000, instructor: "Ps. Joaquín Herrera", duracion: "8 horas", categoria: "Liderazgo", descripcion: "Desarrolla competencias de liderazgo aplicadas a equipos de alto desempeño en entornos exigentes.", temario: ["Estilos de liderazgo situacional", "Comunicación efectiva", "Gestión de conflictos", "Feedback y desarrollo de talento"] },
  { id: "cur2", nombre: "Primeros Auxilios Psicológicos", modalidad: "En vivo (Zoom)", fecha: "2026-06-20", cupos: 25, cuposDisponibles: 3, precio: 120000, instructor: "Ps. Antonia Vega", duracion: "6 horas", categoria: "Salud ocupacional", descripcion: "Capacitación para intervención temprana ante eventos críticos y accidentes laborales.", temario: ["Modelo de intervención PAP", "Contención emocional", "Protocolo post-accidente", "Derivación oportuna"] },
  { id: "cur3", nombre: "Gestión de Personas", modalidad: "En vivo (Zoom)", fecha: "2026-07-02", cupos: 35, cuposDisponibles: 20, precio: 160000, instructor: "Ps. Valentina Morales", duracion: "10 horas", categoria: "RR.HH.", descripcion: "Fundamentos de la gestión moderna de personas y cultura organizacional.", temario: ["Ciclo de vida del colaborador", "Clima y cultura", "Evaluación de desempeño", "Indicadores de RR.HH."] },
  { id: "cur4", nombre: "Prevención de Riesgos Psicosociales", modalidad: "En vivo (Zoom)", fecha: "2026-07-08", cupos: 40, cuposDisponibles: 31, precio: 135000, instructor: "Ps. Camila Soto", duracion: "8 horas", categoria: "Prevención", descripcion: "Cumplimiento normativo y abordaje práctico de riesgos psicosociales (ISTAS21).", temario: ["Marco normativo", "Aplicación de cuestionario", "Análisis de resultados", "Plan de acción"] },
];

// ---------------------------------------------------------------------
// Marketplace
// ---------------------------------------------------------------------
export const productosMarketplace: ProductoMarketplace[] = [
  { id: "m1", nombre: "Test DISC Profesional — Licencia digital", tipo: "Digital", categoria: "Test laborales", descripcion: "Aplicación digital del test DISC con informe automático y baremos actualizados.", precio: 0, paquetes: [{ usos: 5, precio: 75000 }, { usos: 10, precio: 130000 }, { usos: 25, precio: 290000 }], vigencia: "12 meses" },
  { id: "m2", nombre: "Inventario de Personalidad 16PF", tipo: "Digital", categoria: "Test clínicos", descripcion: "Cuestionario factorial de personalidad de aplicación profesional.", precio: 0, paquetes: [{ usos: 5, precio: 95000 }, { usos: 10, precio: 170000 }, { usos: 25, precio: 380000 }], vigencia: "12 meses" },
  { id: "m3", nombre: "Test de Competencias Laborales", tipo: "Digital", categoria: "Test laborales", descripcion: "Batería de competencias configurable por perfil de cargo.", precio: 0, paquetes: [{ usos: 5, precio: 68000 }, { usos: 10, precio: 120000 }, { usos: 25, precio: 260000 }], vigencia: "12 meses" },
  { id: "m4", nombre: "Set de Láminas Test de Rorschach (original)", tipo: "Físico", categoria: "Material original", descripcion: "Set original de 10 láminas con maletín y manual de aplicación.", precio: 285000, stock: 12 },
  { id: "m5", nombre: "Test de Apercepción Temática (TAT) — Material", tipo: "Físico", categoria: "Material original", descripcion: "Set físico original de láminas TAT con guía de interpretación.", precio: 198000, stock: 7 },
  { id: "m6", nombre: "Cubos de Kohs — Test de inteligencia", tipo: "Físico", categoria: "Material original", descripcion: "Material psicométrico original para evaluación de inteligencia no verbal.", precio: 145000, stock: 4 },
];

// ---------------------------------------------------------------------
// Servicios de salud ocupacional
// ---------------------------------------------------------------------
export const servicios = [
  { id: "s1", nombre: "Oximetrías", icono: "activity", descripcion: "Mediciones de saturación de oxígeno para faenas en altura geográfica.", para: "Personal expuesto a gran altura", modalidad: "En faena / presencial", urgente: false },
  { id: "s2", nombre: "EMPA / Exámenes Preventivos", icono: "stethoscope", descripcion: "Exámenes médicos preventivos del adulto y baterías ocupacionales.", para: "Toda la dotación", modalidad: "Centro médico / móvil", urgente: false },
  { id: "s3", nombre: "Primeros Auxilios Psicológicos", icono: "heart-pulse", descripcion: "Intervención psicológica temprana dentro de 48 horas post-accidente.", para: "Equipos afectados por evento crítico", modalidad: "Presencial / remoto urgente", urgente: true },
  { id: "s4", nombre: "Consultoría en RR.HH.", icono: "users", descripcion: "Asesoría estratégica en gestión de personas y desarrollo organizacional.", para: "Gerencias y jefaturas de RR.HH.", modalidad: "Proyecto", urgente: false },
  { id: "s5", nombre: "Capacitaciones Corporativas", icono: "graduation-cap", descripcion: "Programas formativos a medida para equipos y líderes.", para: "Empresas cliente", modalidad: "En vivo / e-learning", urgente: false },
];

// ---------------------------------------------------------------------
// Usuarios y roles
// ---------------------------------------------------------------------
export const usuarios = [
  { id: "u1", nombre: "Catalina Reyes", rol: "Super Admin", email: "creyes@cdso.cl", estado: "Activo", ultimoAcceso: "Hace 5 min" },
  { id: "u2", nombre: "Ps. Valentina Morales", rol: "Psicólogo evaluador", email: "vmorales@cdso.cl", estado: "Activo", ultimoAcceso: "Hace 1 hora" },
  { id: "u3", nombre: "Rodrigo Salinas", rol: "Empresa cliente", email: "rsalinas@cerroandino.cl", estado: "Activo", ultimoAcceso: "Hace 2 horas" },
  { id: "u4", nombre: "María José Fuentes", rol: "Supervisor empresa", email: "mjfuentes@pacifico.cl", estado: "Activo", ultimoAcceso: "Ayer" },
  { id: "u5", nombre: "Tomás Espinoza", rol: "Alumno", email: "tespinoza@mail.com", estado: "Activo", ultimoAcceso: "Hace 3 días" },
  { id: "u6", nombre: "Ps. Andrea Lillo (externa)", rol: "Psicólogo externo", email: "alillo@externo.cl", estado: "Activo", ultimoAcceso: "Hace 4 horas" },
  { id: "u7", nombre: "Internal Admin", rol: "Administrador interno", email: "admin@cdso.cl", estado: "Inactivo", ultimoAcceso: "Hace 1 semana" },
];

export const roles = [
  "Super Admin",
  "Administrador interno",
  "Psicólogo evaluador",
  "Empresa cliente",
  "Supervisor empresa",
  "Alumno",
  "Psicólogo externo",
];

export const permisosModulos = [
  "Dashboard",
  "Evaluaciones",
  "Informes",
  "Empresas",
  "Capacitaciones",
  "Marketplace",
  "Configuración",
];

// ---------------------------------------------------------------------
// Actividad reciente / notificaciones
// ---------------------------------------------------------------------
export const actividad = [
  { id: "a1", texto: "Informe de Matías Fuentealba aprobado", detalle: "Transportes Atacama SpA", tiempo: "Hace 12 min", tipo: "aprobado" },
  { id: "a2", texto: "Nueva evaluación agendada", detalle: "Sebastián Cárcamo · Minera Cerro Andino", tiempo: "Hace 38 min", tipo: "agenda" },
  { id: "a3", texto: "Test DISC completado por candidato", detalle: "Francisca Ortega · Constructora Pacífico", tiempo: "Hace 1 hora", tipo: "test" },
  { id: "a4", texto: "Curso 'Primeros Auxilios Psicológicos' vendido", detalle: "Minera Cerro Andino · 5 cupos", tiempo: "Hace 2 horas", tipo: "venta" },
  { id: "a5", texto: "Psicólogo externo compró 10 créditos DISC", detalle: "Ps. Andrea Lillo", tiempo: "Hace 3 horas", tipo: "marketplace" },
];

export const notificaciones = [
  { id: "n1", titulo: "Informe pendiente de aprobación", texto: "Daniela Paredes — Minera Cerro Andino", tiempo: "Hace 20 min", leida: false },
  { id: "n2", titulo: "Solicitud urgente PAP", texto: "Constructora Pacífico — accidente reportado", tiempo: "Hace 1 hora", leida: false },
  { id: "n3", titulo: "Curso casi agotado", texto: "Primeros Auxilios Psicológicos — 3 cupos", tiempo: "Hace 3 horas", leida: true },
];

// ---------------------------------------------------------------------
// Series para gráficos mock
// ---------------------------------------------------------------------
export const evaluacionesPorMes = [
  { mes: "Ene", valor: 142 },
  { mes: "Feb", valor: 168 },
  { mes: "Mar", valor: 155 },
  { mes: "Abr", valor: 198 },
  { mes: "May", valor: 224 },
  { mes: "Jun", valor: 187 },
];

export const resultadosDistribucion = [
  { label: "Recomendable", valor: 64, color: "#10b981" },
  { label: "Recomendable c/observaciones", valor: 26, color: "#f59e0b" },
  { label: "No recomendable", valor: 10, color: "#ef4444" },
];

export const kpisDashboard = [
  { label: "Evaluaciones agendadas", valor: "48", delta: "+12%", tono: "brand", icon: "calendar" },
  { label: "Test pendientes", valor: "23", delta: "+5", tono: "cyan", icon: "clipboard" },
  { label: "Informes en revisión", valor: "9", delta: "-3", tono: "violet", icon: "file" },
  { label: "Empresas activas", valor: "32", delta: "+2", tono: "emerald", icon: "building" },
  { label: "Capacitaciones vendidas", valor: "127", delta: "+18%", tono: "amber", icon: "graduation" },
  { label: "Psicólogos activos", valor: "12", delta: "+1", tono: "rose", icon: "user" },
];

// Helpers de búsqueda
export const findEmpresa = (id: string) => empresas.find((e) => e.id === id);
export const findCandidato = (id: string) => candidatos.find((c) => c.id === id);
export const findInforme = (id: string) => informes.find((i) => i.id === id);
export const findCurso = (id: string) => cursos.find((c) => c.id === id);
export const findTest = (id: string) => tests.find((t) => t.id === id);
export const findProducto = (id: string) => productosMarketplace.find((p) => p.id === id);

export const clp = (n: number) =>
  n.toLocaleString("es-CL", { style: "currency", currency: "CLP", maximumFractionDigits: 0 });
