"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { getStoredDataAsync, INITIAL_CONTACT_INFO } from "@/lib/data";

const content = {
  es: {
    heading: "Una empresa hondureña de ingeniería de software",
    intro: "Diseñamos, desarrollamos e integramos aplicaciones empresariales. Trabajamos con dirección, equipos técnicos y las personas que usan el sistema cada día para entender cómo una decisión de software afecta su operación.",
    mission: "Misión", vision: "Visión",
    missionText: INITIAL_CONTACT_INFO.mission, visionText: INITIAL_CONTACT_INFO.vision,
    approach: "Cómo trabajamos",
    practices: [
      ["Comprendemos la operación", "Documentamos procesos, excepciones, controles y objetivos con las personas responsables."],
      ["Diseñamos la arquitectura", "Conectamos aplicaciones, infraestructura y datos con los sistemas que la empresa ya utiliza."],
      ["Protegemos lo construido", "Incluimos controles de acceso, trazabilidad, recuperación y mantenimiento en el diseño."],
      ["Acompañamos el crecimiento", "Planificamos cómo incorporar nuevas sedes, usuarios y módulos después de la primera entrega."]
    ],
    values: "Principios de trabajo",
    principles: [
      ["Responsabilidad", "Definimos el alcance, los responsables y los entregables desde el inicio."],
      ["Confidencialidad", "Protegemos los datos operativos, financieros y comerciales, así como la propiedad intelectual."],
      ["Ingeniería práctica", "Elegimos tecnología que el negocio puede integrar y mantener."],
      ["Seguridad desde el diseño", "Incorporamos permisos, protección de datos y gestión de vulnerabilidades."],
      ["Calidad verificable", "Acordamos criterios de aceptación y probamos la solución antes de producción."],
      ["Comunicación continua", "Mantenemos informados a dirección, usuarios clave y responsables técnicos."],
      ["Adopción acompañada", "Preparamos la capacitación y documentación que el equipo necesita para operar."],
      ["Evolución sostenible", "Organizamos la plataforma en módulos que pueden crecer con la empresa."]
    ],
    continuity: "Después de la puesta en marcha",
    followup: "El equipo conserva la documentación, da seguimiento a la operación y acuerda con el cliente una hoja de ruta para las próximas entregas.",
    method: "Conocer la metodología", leaders: "Conocer a los socios"
  },
  en: {
    heading: "A software engineering company based in Honduras",
    intro: "We design, build and integrate business applications. We work with executives, technical teams and the people who use the software every day to understand how each decision affects their work.",
    mission: "Our mission", vision: "Our vision",
    missionText: "Build reliable software that gives businesses greater control over their work, helps them operate efficiently and supports growth.",
    visionText: "Be a trusted technology partner for organizations modernizing, integrating and protecting their operations with custom business software.",
    approach: "How we work",
    practices: [
      ["Understand the operation", "We document processes, exceptions, controls and goals with the people responsible for them."],
      ["Design the architecture", "We connect applications, infrastructure and data to the systems a business already uses."],
      ["Protect what we build", "We design for access control, traceability, recovery and long-term maintenance."],
      ["Plan for growth", "We work out how to add locations, users and modules after the initial release."]
    ],
    values: "Working principles",
    principles: [
      ["Accountability", "We define scope, owners and deliverables at the start of the project."],
      ["Confidentiality", "We protect operational, financial and commercial data as well as intellectual property."],
      ["Practical engineering", "We choose technology a business can integrate and maintain."],
      ["Security by design", "We build in permissions, data protection and vulnerability management."],
      ["Verifiable quality", "We agree on acceptance criteria and test the solution before release."],
      ["Regular communication", "We keep management, key users and technical leads informed."],
      ["Support for adoption", "We prepare the training and documentation teams need to operate the system."],
      ["Sustainable development", "We structure platforms in modules that can grow with the business."]
    ],
    continuity: "After launch",
    followup: "Our team maintains the documentation, follows up on operations and works with the client to plan future releases.",
    method: "Explore our methodology", leaders: "Meet the partners"
  }
};

const wrapper = "mx-auto max-w-[1240px] px-5 sm:px-8 lg:px-10";

export default function NosotrosPage() {
  const { language } = useLanguage();
  const copy = content[language];
  const [contact, setContact] = useState(INITIAL_CONTACT_INFO);
  useEffect(() => {
    let subscribed = true;
    void getStoredDataAsync("contact_info", INITIAL_CONTACT_INFO).then(item => { if (subscribed) setContact(item); });
    return () => { subscribed = false; };
  }, []);
  return (
    <div className="bg-white text-slate-950" id="nosotros-page-container" data-global-motion="off">
      <header className={`${wrapper} py-16 md:py-24`}>
        <p className="text-sm font-semibold text-red-800">{language === "en" ? "About BWP Software" : "Acerca de BWP Software"}</p>
        <h1 className="mt-4 max-w-4xl text-5xl font-semibold leading-tight tracking-[-.05em] md:text-6xl">{copy.heading}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-600">{copy.intro}</p>
      </header>
      <section className="bg-slate-950 py-12 text-white">
        <div className={`${wrapper} grid gap-9 md:grid-cols-2`}>
          {[
            [copy.mission, contact.mission === INITIAL_CONTACT_INFO.mission ? copy.missionText : contact.mission],
            [copy.vision, contact.vision === INITIAL_CONTACT_INFO.vision ? copy.visionText : contact.vision]
          ].map(([title, text]) => <div key={title}><h2 className="text-2xl font-semibold">{title}</h2><p className="mt-3 max-w-xl leading-relaxed text-slate-300">{text}</p></div>)}
        </div>
      </section>
      {[{title: copy.approach, items: copy.practices}, {title: copy.values, items: copy.principles}].map(({title, items}) => (
        <section key={title} className={`${wrapper} grid gap-6 border-b border-slate-200 py-14 md:grid-cols-[1fr_2fr] md:py-16`}>
          <h2 className="text-3xl font-semibold">{title}</h2>
          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2">{items.map(([heading, text]) => <div key={heading}><h3 className="text-lg font-semibold">{heading}</h3><p className="mt-2 text-base text-slate-600">{text}</p></div>)}</div>
        </section>
      ))}
      <section className={`${wrapper} py-14 md:py-18`}>
        <h2 className="text-3xl font-semibold">{copy.continuity}</h2><p className="mt-3 max-w-2xl text-slate-600">{copy.followup}</p>
        <div className="mt-6 flex flex-wrap gap-4"><Link className="rounded bg-red-800 px-5 py-3 font-semibold text-white hover:bg-red-900" href="/metodologia">{copy.method}</Link><Link className="rounded border border-slate-300 px-5 py-3 font-semibold hover:border-slate-600" href="/socios">{copy.leaders}</Link></div>
      </section>
    </div>
  );
}
