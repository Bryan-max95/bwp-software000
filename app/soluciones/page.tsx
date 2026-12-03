"use client";

import { useState } from "react";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { usePublishedCatalog } from "@/hooks/use-published-catalog";
import { translateCatalogText } from "@/lib/catalog-language";
import { INITIAL_SOLUTIONS } from "@/lib/data";
import styles from "../catalog.module.css";

const copy = {
  es: {
    label: "Soluciones empresariales", title: "Módulos para cada proceso de su empresa",
    intro: "Empiece por caja, inventario o administración. Los módulos pueden compartir datos y permisos e integrarse con su ERP a medida que crece la operación.",
    search: "Buscar por proceso, ERP o módulo", filters: "Tipo de solución", all: "Todas", core: "Módulos básicos", advanced: "Especializadas",
    coreTitle: "Módulos administrativos", advancedTitle: "Soluciones especializadas", quote: "Solicitar cotización", discuss: "Solicitar análisis",
    empty: "No encontramos soluciones para esa búsqueda.", reset: "Restablecer filtros",
    custom: "¿Su proceso requiere un módulo a la medida?",
    detail: "Revisamos quién registra y aprueba cada operación, los sistemas conectados, la trazabilidad y los permisos necesarios. Con esa información definimos qué módulos adaptar y cuáles desarrollar.",
    contact: "Diseñar una solución",
  },
  en: {
    label: "Business solutions", title: "Modules for the way your business works",
    intro: "Start with checkout, inventory, or back-office work. Modules can share data and permissions and connect to your ERP as your operation grows.",
    search: "Search by process, ERP, or module", filters: "Solution type", all: "All", core: "Core modules", advanced: "Specialized",
    coreTitle: "Core business modules", advancedTitle: "Specialized solutions", quote: "Request a quote", discuss: "Request an assessment",
    empty: "We couldn’t find a solution matching your search.", reset: "Reset filters",
    custom: "Does your process need a custom module?",
    detail: "We review who enters and approves transactions, which systems share information, and what audit trails and permissions you need. That helps us identify which modules to adapt or build.",
    contact: "Discuss a custom solution",
  },
};

type Filter = "all" | "core" | "advanced";
const filters: Filter[] = ["all", "core", "advanced"];

export default function SolucionesPage() {
  const { language } = useLanguage();
  const t = copy[language];
  const solutions = usePublishedCatalog("solutions", INITIAL_SOLUTIONS);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const local = (value: string) => translateCatalogText(value, language);
  const term = query.trim().toLocaleLowerCase(language);
  const selected = solutions.filter(solution =>
    (filter === "all" || (filter === "advanced") === solution.isStrongAdditional) &&
    [local(solution.title), local(solution.description)].some(text => text.toLocaleLowerCase(language).includes(term))
  );

  return (
    <div className={styles.page} id="soluciones-page-container" data-global-motion="off">
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{t.label}</p><h1>{t.title}</h1><p className={styles.lead}>{t.intro}</p>
        </div>
      </header>
      <div className={`${styles.wrap} ${styles.block}`}>
        <div className={styles.filters}>
          <input id="search-solutions-input" className={styles.search} type="search" aria-label={t.search} placeholder={t.search} value={query} onChange={e => setQuery(e.target.value)} />
          <div role="group" aria-label={t.filters} className={styles.filterGroup}>
            {filters.map(kind => <button key={kind} type="button" className={styles.filter} aria-pressed={filter === kind} onClick={() => setFilter(kind)}>{t[kind]}</button>)}
          </div>
        </div>
        {[false, true].map(specialized => {
          const group = selected.filter(solution => solution.isStrongAdditional === specialized);
          return group.length > 0 && (
            <section key={String(specialized)} className={styles.group} id={specialized ? "advanced-solutions-group" : "core-solutions-group"}>
              <h2 className={styles.title}>{specialized ? t.advancedTitle : t.coreTitle}</h2>
              <div className={styles.grid}>{group.map(solution => (
                <article key={solution.id} className={styles.card} id={`sol-card-${solution.id}`}>
                  <h3>{local(solution.title)}</h3><p>{local(solution.description)}</p>
                  <Link href={`/contacto?solution=${encodeURIComponent(solution.title)}`} className={styles.textLink}>{specialized ? t.discuss : t.quote}</Link>
                </article>
              ))}</div>
            </section>
          );
        })}
        {selected.length === 0 && <div role="status"><p className={styles.body}>{t.empty}</p><button className={styles.textLink} onClick={() => { setFilter("all"); setQuery(""); }}>{t.reset}</button></div>}
      </div>
      <section className={`${styles.tint} ${styles.block}`}>
        <div className={styles.wrap}>
          <h2 className={styles.title}>{t.custom}</h2><p className={styles.lead}>{t.detail}</p>
          <div className={styles.actions}><Link className={styles.button} href="/contacto">{t.contact}</Link></div>
        </div>
      </section>
    </div>
  );
}
