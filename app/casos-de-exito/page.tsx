"use client";

import Link from "next/link";
import { CaseArtwork } from "@/components/CaseArtwork";
import { useLanguage } from "@/components/LanguageProvider";
import { useClientCases } from "@/hooks/use-client-cases";
import type { BWPClientCase } from "@/lib/data";

const wrapper = "mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10";
const smallHeading = "text-sm font-semibold text-red-800";

function ProjectCard({ project, en }: { project: BWPClientCase; en: boolean }) {
  const technicalDetails = [...new Set([...(project.integrations || []), ...project.technologies])];
  return (
    <article id={project.id} className="scroll-mt-28 overflow-hidden rounded-lg border border-slate-200 bg-white">
      <CaseArtwork project={project} />
      <div className="p-6 md:p-8">
        <p className={smallHeading}>{project.industry}</p>
        <h3 className="mt-2 text-3xl font-semibold tracking-tight text-slate-950">{project.companyName}</h3>
        <p className="mt-4 text-lg font-semibold leading-snug text-slate-800">{project.projectTitle}</p>
        <p className="mt-3 leading-relaxed text-slate-600">{project.description}</p>
        {technicalDetails.length > 0 && (
          <ul aria-label={en ? "Technologies and integrations" : "Tecnologías e integraciones"} className="mt-5 flex flex-wrap gap-2">
            {technicalDetails.map(item => <li key={item} className="rounded-sm bg-slate-100 px-2.5 py-1 text-sm text-slate-700">{item}</li>)}
          </ul>
        )}
        <details className="mt-6 border-t border-slate-200">
          <summary className="w-fit cursor-pointer py-3 text-sm font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4 hover:decoration-red-700">
            {en ? "Project details" : "Detalles del proyecto"}<span className="sr-only"> · {project.companyName}</span>
          </summary>
          <dl className="space-y-4 pb-1 text-base text-slate-600">
            {[
              [en ? "Operational challenge" : "Reto operativo", project.challenge],
              [en ? "Our implementation" : "Solución implementada", project.solution],
              [en ? "Outcome" : "Resultado", project.result],
              [en ? "Capabilities" : "Funciones", project.capabilities?.join(" · ")],
              [en ? "Availability" : "Modalidad", project.commercialModel]
            ].map(([label, value]) => value ? <div key={label}><dt className="font-semibold text-slate-900">{label}</dt><dd className="mt-1">{value}</dd></div> : null)}
          </dl>
          {project.testimonial?.text && (
            <blockquote className="mt-4 border-l-2 border-red-700 pl-4 text-slate-700">
              <p>{project.testimonial.text}</p><cite className="mt-2 block text-sm">{[project.testimonial.author, project.testimonial.role].filter(Boolean).join(" · ")}</cite>
            </blockquote>
          )}
        </details>
      </div>
    </article>
  );
}

export default function CasosDeExitoPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const projects = useClientCases();
  const clients = projects.filter(project => project.caseType !== "PRIVATE_PLATFORM");
  const platforms = projects.filter(project => project.caseType === "PRIVATE_PLATFORM");

  return (
    <div className="bg-white text-slate-950" data-global-motion="off">
      <header className="border-b border-slate-200 bg-slate-950 text-white">
        <div className={`${wrapper} grid items-end gap-8 py-16 md:grid-cols-[1.25fr_1fr] md:py-20`}>
          <div>
            <p className="text-sm font-semibold text-red-300">BWP Software</p>
            <h1 className="mt-4 text-5xl font-semibold leading-none tracking-[-.055em] sm:text-6xl lg:text-7xl">{en ? "Case studies" : "Casos de éxito"}</h1>
          </div>
          <p className="max-w-xl text-lg leading-relaxed text-slate-300">
            {en ? "Explore the software behind a store checkout, a hotel and café, and a self-storage billing operation. Each project starts with the work people do every day." : "Conozca el software que usamos para llevar una venta de caja a factura, gestionar un hotel y su cafetería o conectar los cobros de una empresa de almacenamiento."}
          </p>
        </div>
      </header>
      {clients.length > 0 && (
        <section className={`${wrapper} py-14 md:py-20`} aria-labelledby="client-projects-heading">
          <h2 id="client-projects-heading" className="mb-7 text-3xl font-semibold tracking-tight sm:text-4xl">{en ? "Client projects" : "Proyectos para clientes"}</h2>
          <div className="grid items-start gap-5 md:grid-cols-2 md:gap-7">{clients.map(project => <ProjectCard key={project.id} project={project} en={en} />)}</div>
        </section>
      )}
      {platforms.length > 0 && (
        <section className="border-y border-slate-200 bg-slate-50 py-14 md:py-20" aria-labelledby="private-platforms-heading">
          <div className={wrapper}>
            <h2 id="private-platforms-heading" className="text-3xl font-semibold tracking-tight sm:text-4xl">{en ? "BWP platforms" : "Plataformas BWP"}</h2>
            <p className="mb-7 mt-3 max-w-2xl text-lg text-slate-600">{en ? "Software available by subscription or private license for retail, distribution, finance and tax operations." : "Software por suscripción o licencia privada para comercio, distribución, finanzas y gestión fiscal."}</p>
            <div className="grid items-start gap-5 md:grid-cols-2 md:gap-7">{platforms.map(project => <ProjectCard key={project.id} project={project} en={en} />)}</div>
          </div>
        </section>
      )}
      <section className={`${wrapper} flex flex-wrap items-center justify-between gap-6 py-14 md:py-20`}>
        <h2 className="max-w-xl text-3xl font-semibold tracking-tight">{en ? "What does your team need to build?" : "¿Qué sistema necesita su equipo?"}</h2>
        <Link href="/contacto" className="rounded-md bg-red-800 px-6 py-3 font-semibold text-white hover:bg-red-900">{en ? "Discuss a project" : "Hablemos de su proyecto"}</Link>
      </section>
    </div>
  );
}
