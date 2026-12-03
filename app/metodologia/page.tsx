import Link from "next/link";
import { ArrowRight, CheckCircle2, ClipboardCheck, Code2, Database, Rocket, Search, ShieldCheck } from "lucide-react";
import { getLanguage, pageMetadata } from "@/lib/server/language";

export function generateMetadata() {
  return pageMetadata("Metodología de Desarrollo Empresarial | BWP Software",
    "Our approach | BWP Software",
    "Conozca cómo BWP Software analiza, diseña, desarrolla, valida e implementa soluciones empresariales con entregables y control por fases.",
    "Our software delivery process from discovery and design to launch and support.");
}

export default async function MetodologiaPage() {
  const language = await getLanguage();
  const t = (es: string, en: string) => language === "en" ? en : es;

  const phases = [
    { icon: Search, number: "01", title: t("Descubrimiento y diagnóstico", "Discovery and assessment"), text: t("Entrevistamos a responsables y usuarios clave, documentamos procesos, sistemas actuales, datos, restricciones, riesgos y objetivos de negocio.", "We interview process owners and users, then document workflows, systems, data, constraints, risks and business goals."), outputs: [t("Mapa de procesos", "Process map"), t("Inventario de integraciones", "Integration inventory"), t("Problemas priorizados", "Prioritized issues"), t("Objetivos y alcance inicial", "Goals and initial scope")] },
    { icon: ClipboardCheck, number: "02", title: t("Definición funcional", "Functional requirements"), text: t("Convertimos la operación en requerimientos claros, módulos, perfiles, reglas de negocio, flujos de aprobación e indicadores de éxito.", "We define modules, roles, business rules, approval workflows and success measures with your team."), outputs: [t("Requerimientos funcionales", "Functional requirements"), t("Historias y escenarios", "User stories and scenarios"), t("Matriz de roles", "Role matrix"), t("Criterios de aceptación", "Acceptance criteria")] },
    { icon: Database, number: "03", title: t("Arquitectura y experiencia", "Architecture and user experience"), text: t("Definimos componentes, modelo de datos, interfaces, integraciones, seguridad y estrategia de despliegue local, nube o híbrida.", "We design components, data models, interfaces, integrations, security and the deployment approach."), outputs: [t("Arquitectura propuesta", "Proposed architecture"), t("Modelo de información", "Data model"), t("Prototipos de interfaz", "Interface prototypes"), t("Plan de integración", "Integration plan")] },
    { icon: Code2, number: "04", title: t("Construcción iterativa", "Iterative development"), text: t("Desarrollamos por entregas controladas para validar temprano los flujos críticos y mantener visibilidad sobre el avance real.", "Working releases let your team test essential workflows early and see progress throughout the project."), outputs: [t("Entregas demostrables", "Working releases"), t("Revisión periódica", "Regular reviews"), t("Control de cambios", "Change tracking"), t("Documentación técnica", "Technical documentation")] },
    { icon: ShieldCheck, number: "05", title: t("Validación y preparación", "Testing and launch preparation"), text: t("Probamos reglas, permisos, rendimiento, integraciones y migración. Los usuarios clave validan el sistema antes de producción.", "We test business rules, permissions, performance, integrations and migration. Key users validate the system before launch."), outputs: [t("Pruebas funcionales", "Functional tests"), t("Validación de usuarios", "User acceptance testing"), t("Plan de migración", "Migration plan"), t("Plan de salida", "Launch plan")] },
    { icon: Rocket, number: "06", title: t("Implementación y evolución", "Implementation and ongoing development"), text: t("Desplegamos, capacitamos y acompañamos la adopción. Después de estabilizar, priorizamos mejoras con base en la operación real.", "We deploy the system, train users and support adoption. Once it is stable, we prioritize improvements based on day-to-day use."), outputs: [t("Puesta en producción", "Production launch"), t("Capacitación", "Training"), t("Soporte de estabilización", "Post-launch support"), t("Hoja de ruta evolutiva", "Development roadmap")] }
  ];

  return (
    <div className="bwp-corporate-palette bg-white pb-24">
      <section className="bg-slate-950 text-white pt-28 pb-20 border-b-4 border-red-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8"><span className="text-xs font-mono text-red-400 uppercase tracking-[0.25em]">BWP Delivery Framework</span><h1 className="text-4xl lg:text-6xl font-extrabold mt-4 leading-tight">{t("Del problema operativo a una solución lista para crecer", "From an operational challenge to a working system")}</h1><p className="text-lg text-slate-300 mt-6 max-w-3xl leading-relaxed">{t("Nuestro proceso reduce incertidumbre, mantiene alineada a la gerencia y entrega evidencia concreta en cada fase del proyecto.", "Each phase gives managers a clear view of progress, decisions and deliverables.")}</p></div>
          <div className="lg:col-span-4 bg-slate-900 border border-slate-800 rounded-xl p-6"><p className="text-xs text-slate-500 uppercase tracking-widest">{t("Principio de ejecución", "How we work")}</p><p className="font-semibold mt-3">{t("Cada fase debe producir decisiones, documentos o software verificable antes de avanzar.", "Each phase produces documented decisions, deliverables or working software for review.")}</p></div>
        </div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="space-y-5">{phases.map((phase) => { const Icon = phase.icon; return <article key={phase.number} className="grid lg:grid-cols-12 gap-6 border border-slate-200 rounded-2xl p-6 lg:p-8 hover:shadow-lg transition-shadow"><div className="lg:col-span-1"><span className="text-2xl font-mono font-bold text-red-800">{phase.number}</span></div><div className="lg:col-span-6"><Icon className="w-6 h-6 text-slate-800 mb-4"/><h2 className="text-2xl font-bold text-slate-900">{phase.title}</h2><p className="text-slate-600 mt-3 leading-relaxed">{phase.text}</p></div><div className="lg:col-span-5 bg-slate-50 rounded-xl p-5"><p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">{t("Entregables principales", "What you receive")}</p><div className="grid sm:grid-cols-2 gap-3">{phase.outputs.map(output => <div key={output} className="flex gap-2 text-sm text-slate-700"><CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"/>{output}</div>)}</div></div></article>})}</div>
      </section>
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"><div className="bg-red-900 text-white rounded-2xl p-8 lg:p-12 flex flex-col lg:flex-row justify-between lg:items-center gap-6"><div><h2 className="text-3xl font-bold">{t("Convierta su necesidad en una hoja de ruta ejecutable", "Build a roadmap for your project")}</h2><p className="text-red-100 mt-2">{t("Comencemos con un análisis de su operación, sistemas actuales y prioridades.", "Start with a review of your operations, existing systems and priorities.")}</p></div><Link href="/contacto?type=meeting" className="inline-flex items-center justify-center gap-2 bg-white text-red-900 px-6 py-3 rounded-lg font-bold shrink-0">{t("Solicitar reunión técnica", "Schedule a technical discussion")} <ArrowRight className="w-4 h-4"/></Link></div></section>
    </div>
  );
}
