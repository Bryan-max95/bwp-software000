"use client";

import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import { useLanguage } from "@/components/LanguageProvider";
import ProjectsCarousel from "@/components/ProjectsCarousel";
import { INITIAL_PRODUCTS, INITIAL_SOLUTIONS } from "@/lib/data";
import { translateCatalogText } from "@/lib/catalog-language";
import { usePublishedCatalog } from "@/hooks/use-published-catalog";
import styles from "./home.module.css";

const copy = {
  es: {
    capabilities: "Qué hacemos",
    areas: [
      ["Aplicaciones empresariales", "Plataformas web, móviles y de escritorio."],
      ["Integración de sistemas", "Conexiones con ERP, SAP Business One y APIs."],
      ["Datos y reportes", "Bases de datos y paneles para la gerencia."],
    ],
    projects: "Proyectos seleccionados",
    projectsIntro: "Conozca los sistemas que desarrollamos para comercio, hotelería y otras operaciones.",
    allProjects: "Todos los casos de éxito",
    software: "Soluciones empresariales",
    solutionIntro: "Elija un proceso para explorar los módulos que podemos adaptar a su empresa.",
    catalogLink: "Explorar soluciones",
    featured: "Producto destacado",
    productLink: "Ver producto",
    productSite: "Sitio del producto",
    contact: "¿Qué proceso quiere mejorar?",
    contactIntro: "Cuéntenos cómo trabaja su equipo y qué necesita resolver.",
    contactButton: "Contactar al equipo",
  },
  en: {
    capabilities: "What we do",
    areas: [
      ["Business applications", "Web, mobile, and desktop platforms."],
      ["Systems integration", "Connections to ERP systems, SAP Business One, and APIs."],
      ["Data and reporting", "Databases and dashboards for decision-makers."],
    ],
    projects: "Selected projects",
    projectsIntro: "Explore the systems we’ve built for retail, hospitality, and other businesses.",
    allProjects: "All case studies",
    software: "Business solutions",
    solutionIntro: "Choose a business process to explore the modules we can tailor to your team.",
    catalogLink: "Explore solutions",
    featured: "Featured product",
    productLink: "View product",
    productSite: "Product website",
    contact: "Which process would you like to improve?",
    contactIntro: "Tell us how your team works and what you need to solve.",
    contactButton: "Contact our team",
  },
};

const areaLinks = ["/servicios", "/integraciones", "/data-engineering-bi"];

export default function HomePage() {
  const { language } = useLanguage();
  const t = copy[language];
  const solutions = usePublishedCatalog("solutions", INITIAL_SOLUTIONS);
  const products = usePublishedCatalog("products", INITIAL_PRODUCTS);
  const highlightedSolutions = solutions.filter(solution => !solution.isStrongAdditional).slice(0, 6);
  const product = products[0];

  return (
    <div className={styles.home} id="home-page-container" data-global-motion="off">
      <HomeHero />

      <nav aria-label={t.capabilities} className={styles.capabilities}>
        <ul className={`${styles.container} ${styles.capabilityList}`}>
          {t.areas.map(([title, summary], index) => (
            <li key={areaLinks[index]}>
              <Link href={areaLinks[index]}>{title}</Link>
              <p>{summary}</p>
            </li>
          ))}
        </ul>
      </nav>

      <section className={`${styles.container} ${styles.section}`} aria-labelledby="home-projects">
        <div className={styles.sectionHeading}>
          <div>
            <h2 id="home-projects">{t.projects}</h2>
            <p className={styles.sectionIntro}>{t.projectsIntro}</p>
          </div>
          <Link className={styles.textLink} href="/casos-de-exito">{t.allProjects}</Link>
        </div>
        <ProjectsCarousel />
      </section>

      {(highlightedSolutions.length > 0 || product) && (
        <section className={`${styles.catalog} ${styles.section}`}>
          <div className={`${styles.container} ${styles.catalogGrid}`}>
            {highlightedSolutions.length > 0 && (
              <div className={styles.product}>
                <h2>{t.software}</h2>
                <p className={styles.detail}>{t.solutionIntro}</p>
                <ul className={styles.solutionList}>
                  {highlightedSolutions.map(solution => (
                    <li key={solution.id}>
                      <Link href={`/soluciones#sol-card-${solution.id}`}>{translateCatalogText(solution.title, language)}</Link>
                    </li>
                  ))}
                </ul>
                <div className={styles.actions}><Link className={styles.textLink} href="/soluciones">{t.catalogLink}</Link></div>
              </div>
            )}
            {product && (
              <div className={styles.product}>
                <p className={styles.eyebrow}>{t.featured}</p>
                <h2>{translateCatalogText(product.title, language)}</h2>
                <p className={styles.detail}>{translateCatalogText(product.description, language)}</p>
                <div className={styles.actions}>
                  <Link className={styles.button} href={`/productos#prod-card-${product.id}`}>{t.productLink}</Link>
                  {product.externalUrl && <a className={styles.textLink} href={product.externalUrl} target="_blank" rel="noopener noreferrer">{t.productSite}</a>}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      <section className={`${styles.contact} ${styles.section}`}>
        <div className={`${styles.container} ${styles.contactLayout}`}>
          <div>
            <h2>{t.contact}</h2>
            <p className={styles.contactText}>{t.contactIntro}</p>
          </div>
          <Link href="/contacto" className={styles.lightButton}>{t.contactButton}</Link>
        </div>
      </section>
    </div>
  );
}
