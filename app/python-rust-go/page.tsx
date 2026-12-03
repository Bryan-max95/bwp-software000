import Link from "next/link";
import { getLanguage, pageMetadata } from "@/lib/server/language";

export function generateMetadata() {
  return pageMetadata("Desarrollo con Python, Rust y Go | BWP Software", "Python, Rust and Go development | BWP Software",
    "Automatización, servicios concurrentes y componentes de alto rendimiento para plataformas empresariales.",
    "Automation, concurrent services and performance-critical components for business platforms.");
}

export default async function EngineeringLanguages() {
  const en = await getLanguage() === "en";
  const languages = en ? [
    ["Python", "Automation and integration", "Import records, reconcile files and run scheduled jobs. We design validation rules, exception handling and audit logs so the operations team can trace each run."],
    ["Rust", "Performance-critical components", "Parse large files or process many messages with explicit memory and concurrency controls. We measure representative loads before choosing which component to optimize."],
    ["Go", "Concurrent network services", "Build APIs and background workers that handle multiple requests and integrations. Each service has timeouts, cancellation and limits that protect dependent systems."]
  ] : [
    ["Python", "Automatización e integración", "Importamos registros, conciliamos archivos y programamos tareas. Definimos validaciones, manejo de excepciones y bitácoras para que el equipo pueda seguir cada ejecución."],
    ["Rust", "Componentes de alto rendimiento", "Procesamos archivos grandes o flujos de mensajes con control de memoria y concurrencia. Medimos cargas representativas antes de elegir el componente que conviene optimizar."],
    ["Go", "Servicios de red concurrentes", "Construimos API y procesos en segundo plano para atender solicitudes e integraciones simultáneas. Definimos tiempos de espera, cancelación y límites para proteger los sistemas conectados."]
  ];
  return <div className="bg-white text-slate-950"><header className="bg-slate-950 text-white"><div className="mx-auto max-w-6xl px-6 py-20">
    <p className="font-semibold text-rose-300">{en ? "Software engineering" : "Ingeniería de software"}</p>
    <h1 className="mt-4 max-w-4xl text-5xl font-semibold md:text-6xl">{en ? "Development with Python, Rust and Go" : "Desarrollo con Python, Rust y Go"}</h1>
    <p className="mt-6 max-w-3xl text-lg text-slate-300">{en ? "We choose a language around the workload, deployment environment and the team that will maintain it." : "Elegimos el lenguaje según la carga de trabajo, el entorno de despliegue y el equipo que dará mantenimiento."}</p></div></header>
    <div className="mx-auto max-w-6xl px-6 py-14">{languages.map(([name,title,detail]) => <section className="grid gap-5 border-t border-slate-300 py-8 md:grid-cols-[1fr_2fr]" key={name}><h2 className="text-4xl font-semibold text-red-900">{name}</h2><div><h3 className="text-2xl font-semibold">{title}</h3><p className="mt-3 max-w-2xl leading-relaxed text-slate-600">{detail}</p></div></section>)}
    <div className="mt-8 rounded-lg bg-slate-100 p-7"><h2 className="text-2xl font-semibold">{en ? "From prototype to production" : "Del prototipo a producción"}</h2>
    <p className="my-4 max-w-3xl">{en ? "We agree on representative data, expected volume and acceptance criteria. Delivery includes tests, deployment instructions and operating guidance for the team." : "Acordamos datos representativos, volumen esperado y criterios de aceptación. La entrega incluye pruebas, instrucciones de despliegue y una guía operativa para el equipo."}</p>
    <Link className="font-semibold text-red-900 underline underline-offset-4" href="/contacto?service=Python%2C%20Rust%20y%20Go">{en ? "Discuss a technical requirement" : "Consultar una necesidad técnica"}</Link></div></div></div>;
}
