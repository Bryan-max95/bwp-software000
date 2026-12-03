"use client";

import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { usePublishedCatalog } from "@/hooks/use-published-catalog";
import { translateCatalogText } from "@/lib/catalog-language";
import { INITIAL_SERVICES } from "@/lib/data";
import styles from "../catalog.module.css";

const copy = {
  es: {
    label: "Servicios",
    title: "Desarrollo e integración de software",
    intro: "Diseñamos, construimos e implementamos plataformas web, de escritorio y móviles. Cada proyecto parte de los datos, las personas y los equipos que intervienen en su operación.",
    schedule: "Solicitar una consulta",
    method: "Conocer la metodología",
    scope: "Alcance del servicio",
    discuss: "Consultar sobre este servicio",
    principles: "Cómo diseñamos sus sistemas",
    principlesList: [
      ["Procesos", "Identificamos responsables, aprobaciones y excepciones antes de diseñar las pantallas."],
      ["Arquitectura", "Definimos módulos y datos que puedan incorporar más usuarios y sucursales."],
      ["Seguridad", "Incluimos permisos, registros de actividad y protección de la información desde el diseño."],
      ["Integraciones", "Conectamos los sistemas con ERP, bancos, equipos y plataformas externas según el alcance."],
    ],
    stages: "Cómo trabajamos",
    stagesList: [
      ["Diagnóstico", "Revisamos su operación, sus sistemas actuales y las necesidades de los usuarios."],
      ["Definición del alcance", "Acordamos los módulos, los entregables, las prioridades y los criterios de aceptación."],
      ["Desarrollo y pruebas", "Entregamos avances para que su equipo pueda validar los flujos de trabajo."],
      ["Implementación y soporte", "Migramos la información, capacitamos al equipo y acompañamos la puesta en marcha."],
    ],
  },
  en: {
    label: "Services",
    title: "Software development and integration",
    intro: "We design, build, and deploy web, desktop, and mobile platforms. Each project starts with the data, people, and equipment involved in your day-to-day work.",
    schedule: "Request a consultation",
    method: "Explore our process",
    scope: "Service scope",
    discuss: "Discuss this service",
    principles: "How we design your systems",
    principlesList: [
      ["Processes", "We identify owners, approvals, and exceptions before designing screens."],
      ["Architecture", "We plan modules and data structures that can accommodate more users and branches."],
      ["Security", "We account for permissions, activity logs, and data protection from the start."],
      ["Integration", "We connect ERP systems, banks, hardware, and third-party platforms according to the project scope."],
    ],
    stages: "How we work",
    stagesList: [
      ["Discovery", "We review your operations, existing systems, and user needs."],
      ["Scope", "We agree on modules, deliverables, priorities, and acceptance criteria."],
      ["Development and testing", "We deliver working increments so your team can validate workflows."],
      ["Deployment and support", "We migrate data, train your team, and support the launch."],
    ],
  },
};

export default function ServiciosPage() {
  const { language } = useLanguage();
  const t = copy[language];
  const services = usePublishedCatalog("services", INITIAL_SERVICES);
  const local = (value: string) => translateCatalogText(value, language);

  return (
    <div className={styles.page} id="servicios-page-container" data-global-motion="off">
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{t.label}</p><h1>{t.title}</h1><p className={styles.lead}>{t.intro}</p>
          <div className={styles.actions}>
            <Link href="/contacto?type=meeting" className={styles.button}>{t.schedule}</Link>
            <Link href="/metodologia" className={styles.textLink}>{t.method}</Link>
          </div>
        </div>
      </header>
      <section className={`${styles.wrap} ${styles.block}`} aria-label={t.label}>
        {services.map(service => (
          <article key={service.id} className={styles.row}>
            <div>
              <h2>{local(service.title)}</h2><p>{local(service.description)}</p>
              <Link href={`/contacto?service=${encodeURIComponent(service.title)}`} className={styles.textLink}>{t.discuss}</Link>
            </div>
            <div><h3 className={styles.subheading}>{t.scope}</h3>
              <ul className={`${styles.list} ${styles.columns}`}>
                {service.includes.map(item => <li key={item}>{local(item)}</li>)}
              </ul>
            </div>
          </article>
        ))}
      </section>
      {[{ title: t.principles, rows: t.principlesList }, { title: t.stages, rows: t.stagesList }].map(({ title, rows }, index) => (
        <section key={title} className={`${styles.block} ${index === 0 ? styles.tint : ""}`}>
          <div className={styles.wrap}>
            <h2 className={styles.title}>{title}</h2>
            <ul className={styles.steps}>{rows.map(([heading, detail]) => (
              <li key={heading}><h3>{heading}</h3><p>{detail}</p></li>
            ))}</ul>
          </div>
        </section>
      ))}
    </div>
  );
}
