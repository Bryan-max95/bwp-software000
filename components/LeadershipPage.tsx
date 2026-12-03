"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { getStoredDataAsync, INITIAL_LEADERSHIP } from "@/lib/data";
import { useLanguage } from "@/components/LanguageProvider";

const content = {
  es: {
    title: "Socios y liderazgo",
    intro: "Bryan Cárcamo y Carlos Álvarez dirigen BWP Software y participan en las decisiones sobre arquitectura, seguridad, integración y evolución de sus plataformas.",
    role: "Socio y CEO de BWP Software",
    bryan: "Bryan dirige BWP Software y BWP Retail POS. También fundó BWP Pentesting, donde ejerce como CEO. Su trabajo conecta la arquitectura de plataformas empresariales con el desarrollo de productos y la seguridad.",
    carlos: "Carlos es socio y CEO de BWP Software. Participa en la dirección de la empresa y en la planificación de proyectos que convierten necesidades operativas complejas en soluciones de software.",
    securityHeading: "BWP Pentesting",
    securityText: "La iniciativa fundada por Bryan Cárcamo desarrolla tecnología para proteger y supervisar los dispositivos que una empresa conecta a su red.",
    securityAreas: [
      ["Identidad del dispositivo", "Reconocimiento y control de los equipos autorizados."],
      ["Visibilidad y monitoreo", "Seguimiento del estado, actividad y eventos relevantes de cada equipo."],
      ["Protección por capas", "Controles técnicos para reducir la exposición y gestionar amenazas."]
    ],
    visit: "Visitar bwpentesting.com",
    direction: "Principios de dirección",
    principles: [
      ["Prioridades del negocio", "Cada decisión técnica responde a una necesidad operativa, comercial o estratégica."],
      ["Responsabilidad en la ejecución", "Alcance, responsables, riesgos y entregables se mantienen visibles durante el proyecto."],
      ["Arquitectura e integración", "Las plataformas se diseñan para trabajar con los datos, procesos y sistemas existentes."],
      ["Seguridad", "El equipo incorpora protección, trazabilidad y continuidad en todo el ciclo de ingeniería."]
    ],
    meet: "Reúnase con la dirección de BWP", meetText: "Cuéntenos cómo trabaja su equipo, qué sistemas utiliza y qué necesita construir.", cta: "Coordinar una reunión"
  },
  en: {
    title: "Partners and leadership",
    intro: "Bryan Cárcamo and Carlos Álvarez lead BWP Software and help shape the architecture, security, integration and long-term development of its platforms.",
    role: "Partner and CEO, BWP Software",
    bryan: "Bryan leads BWP Software and BWP Retail POS. He also founded BWP Pentesting and serves as its CEO. His work brings together enterprise architecture, product development and security.",
    carlos: "Carlos is a partner and CEO of BWP Software. He helps guide the company and plan projects that turn complex operational requirements into software.",
    securityHeading: "BWP Pentesting",
    securityText: "Founded by Bryan Cárcamo, BWP Pentesting develops technology that helps businesses protect and monitor the devices connected to their networks.",
    securityAreas: [
      ["Device identity", "Identify and manage endpoints in authorized environments."],
      ["Visibility and monitoring", "Track each endpoint’s status, activity and relevant events."],
      ["Layered protection", "Apply technical controls to reduce exposure and support threat management."]
    ],
    visit: "Visit bwpentesting.com",
    direction: "Leadership principles",
    principles: [
      ["Business priorities", "Every technology decision addresses a specific operational, commercial or strategic need."],
      ["Accountability", "Teams track scope, ownership, risks and deliverables throughout the project."],
      ["Architecture and integration", "Platforms are designed to work with existing data, processes and systems."],
      ["Security", "The team considers protection, traceability and continuity throughout the engineering lifecycle."]
    ],
    meet: "Meet with BWP’s leadership", meetText: "Tell us how your team works, which systems you use and what you need to build.", cta: "Schedule a meeting"
  }
};

const wrapper = "mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10";

export default function LeadershipPage() {
  const { language } = useLanguage();
  const copy = content[language];
  const [leadership, setLeadership] = useState(INITIAL_LEADERSHIP);
  useEffect(() => {
    let subscribed = true;
    void getStoredDataAsync("leadership", INITIAL_LEADERSHIP).then(data => { if (subscribed) setLeadership(data); });
    return () => { subscribed = false; };
  }, []);
  const people = [
    { name: "Bryan Cárcamo", initials: "BC", photo: leadership.bryanImage, summary: copy.bryan },
    { name: "Carlos Álvarez", initials: "CA", photo: leadership.carlosImage, summary: copy.carlos }
  ];
  return (
    <div className="bg-white text-slate-950" data-global-motion="off">
      <header className="bg-slate-950 py-16 text-white md:py-20">
        <div className={wrapper}><p className="text-sm font-semibold text-red-300">BWP Software</p><h1 className="mt-4 text-5xl font-semibold leading-tight tracking-[-.05em] md:text-6xl">{copy.title}</h1><p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-300">{copy.intro}</p></div>
      </header>
      <section className={`${wrapper} grid gap-8 py-14 md:grid-cols-2 md:py-18`}>
        {people.map(person => (
          <article key={person.name} className="border-b border-slate-200 pb-6">
            <div className="relative grid size-32 place-items-center overflow-hidden rounded-md bg-slate-100 text-4xl font-semibold text-slate-700">
              {person.photo ? <Image src={person.photo} alt={person.name} fill unoptimized className="object-cover" /> : <span aria-hidden="true">{person.initials}</span>}
            </div>
            <p className="mt-5 text-sm font-semibold text-red-800">{copy.role}</p><h2 className="mt-2 text-3xl font-semibold">{person.name}</h2>
            <p className="mt-4 max-w-xl leading-relaxed text-slate-600">{person.summary}</p>
          </article>
        ))}
      </section>
      <section className="border-y border-slate-200 bg-slate-50 py-14">
        <div className={`${wrapper} grid gap-8 md:grid-cols-2`}>
          <div><h2 className="text-3xl font-semibold">{copy.securityHeading}</h2><p className="mt-3 max-w-xl text-slate-600">{copy.securityText}</p><a className="mt-4 inline-flex font-semibold text-red-800 underline underline-offset-4" href="https://www.bwpentesting.com/" target="_blank" rel="noopener noreferrer">{copy.visit}</a></div>
          <div className="space-y-4">{copy.securityAreas.map(([title, text]) => <div key={title}><h3 className="text-lg font-semibold">{title}</h3><p className="mt-1 text-slate-600">{text}</p></div>)}</div>
        </div>
      </section>
      <section className={`${wrapper} py-14`}>
        <h2 className="text-3xl font-semibold">{copy.direction}</h2>
        <div className="mt-7 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{copy.principles.map(([title, text]) => <div key={title}><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div>)}</div>
      </section>
      <section className={`${wrapper} flex flex-wrap items-center justify-between gap-6 border-t border-slate-200 py-14`}>
        <div><h2 className="text-3xl font-semibold">{copy.meet}</h2><p className="mt-3 text-slate-600">{copy.meetText}</p></div>
        <Link href="/contacto?type=meeting" className="rounded bg-red-800 px-5 py-3 font-semibold text-white hover:bg-red-900">{copy.cta}</Link>
      </section>
    </div>
  );
}
