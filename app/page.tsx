"use client";

import Image from "next/image";
import Link from "next/link";
import HomeHero from "@/components/HomeHero";
import { useLanguage } from "@/components/LanguageProvider";
import { INITIAL_PRODUCTS, INITIAL_SOLUTIONS } from "@/lib/data";
import { translateCatalogText } from "@/lib/catalog-language";
import { usePublishedCatalog } from "@/hooks/use-published-catalog";
import { homeContent } from "@/lib/home-content";
import s from "./home.module.css";

export default function HomePage() {
  const { language } = useLanguage();
  const en = language === "en";
  const t = (es: string, english: string) => en ? english : es;
  const c = homeContent[language];
  const solutions = usePublishedCatalog("solutions", INITIAL_SOLUTIONS).filter(item => !item.isStrongAdditional).slice(0, 10);
  const [product] = usePublishedCatalog("products", INITIAL_PRODUCTS);
  const catalogText = (value: string) => translateCatalogText(value, language);

  return <div className={s.home} id="home-page-container">
    <HomeHero />
    <section className={`${s.container} ${s.section}`} id="plataforma">
      <div className={s.splitIntro}>
        <div><p className={s.eyebrow}>{t("La plataforma empresarial", "The enterprise platform")}</p>
          <h2>{t("Una operación, desde el primer pedido hasta el cierre.", "One operation, from the first order to the closing report.")}</h2></div>
        <p>{t("Una venta puede empezar en el teléfono, descontar existencias en bodega, generar una factura y llegar al reporte de gerencia. Diseñamos las aplicaciones, los datos y los controles que conectan cada paso con su sistema administrativo.", "A sale can start on a phone, update warehouse stock, generate an invoice and appear in a management report. We design the applications, data and controls that connect each step with your back office.")}</p>
      </div>
      <div className={s.outcomes}>{c.impact.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
    </section>
    <section className={s.architecture}><div className={`${s.container} ${s.section} ${s.twoCol}`}>
      <div><p className={s.eyebrow}>{t("Arquitectura empresarial", "Enterprise architecture")}</p>
        <h2>{t("Cómo se conectan las partes de su plataforma", "How your platform fits together")}</h2>
        <p>{t("Definimos dónde se registra cada dato, qué aplicaciones pueden modificarlo y cómo se comparte entre sedes y equipos. La misma arquitectura admite una instalación local, servicios en la nube o ambos.", "We define where each record originates, which applications may update it and how it moves across locations and teams. The same architecture can support local infrastructure, cloud services or both.")}</p>
        <Link href="/arquitectura">{t("Explorar la arquitectura", "Explore the architecture")}</Link>
      </div>
      <dl className={s.layerList}>{c.layers.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}</dl>
    </div></section>
    <section className={`${s.container} ${s.section}`} id="capacidades">
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>{t("Qué desarrollamos", "What we build")}</p><h2>{t("Capacidades de ingeniería", "Engineering capabilities")}</h2></div>
        <Link className={s.textLink} href="/servicios">{t("Todos los servicios", "All services")}</Link></div>
      <div className={s.capGrid}>{c.capabilities.map(([name, text, href]) => <article key={name}><h3><Link href={href}>{name}</Link></h3><p>{text}</p></article>)}</div>
      <div className={s.technology}><div><h3>{t("Ecosistema tecnológico", "Technology ecosystem")}</h3><p>{t("Diseñamos para Microsoft Azure, AWS y Google Cloud, además de servidores locales e híbridos. La elección depende de los equipos existentes, las integraciones y el costo de operar la plataforma.", "We design for Microsoft Azure, AWS and Google Cloud as well as on-premises and hybrid environments. The choice depends on existing infrastructure, integrations and the cost of operating the platform.")}</p><Link className={s.textLink} href="/tecnologias">{t("Explorar tecnologías y nube", "Explore technology and cloud")}</Link></div>
      <dl><div><dt>{t("Web y movilidad", "Web and mobile")}</dt><dd>React · TypeScript · Next.js · Java · Flutter</dd></div><div><dt>{t("Servicios y escritorio", "Services and desktop")}</dt><dd>Python · Rust · Go · C# · C++</dd></div><div><dt>{t("Datos e infraestructura", "Data and infrastructure")}</dt><dd>PostgreSQL · SQL Server · MySQL · Linux</dd></div></dl></div>
    </section>
    {solutions.length > 0 && <section className={s.catalog}><div className={`${s.container} ${s.section} ${s.twoCol}`}>
      <div><p className={s.eyebrow}>{t("Soluciones empresariales", "Business solutions")}</p><h2>{t("Módulos para cada etapa del negocio", "Modules for each stage of your business")}</h2>
        <p>{t("Inicie con el proceso que necesita controlar hoy y conecte nuevos módulos conforme crezcan el volumen de ventas, las sucursales o el equipo.", "Start with the process you need to manage today and connect additional modules as sales volumes, locations or teams grow.")}</p>
        <Link href="/soluciones" className={s.textLink}>{t("Ver el catálogo completo", "View the full catalog")}</Link></div>
      <ul className={s.solutionList}>{solutions.map(item => <li key={item.id}><Link href={`/soluciones#sol-card-${item.id}`}>{catalogText(item.title)}</Link></li>)}</ul>
    </div></section>}
    {product && <section className={`${s.container} ${s.section} ${s.productLayout}`}>
      <div><p className={s.eyebrow}>{t("Producto BWP", "BWP product")}</p><h2>{catalogText(product.title)}</h2><p>{catalogText(product.description)}</p>
        <ul className={s.featureList}>{product.features.map(feature => <li key={feature}>{catalogText(feature)}</li>)}</ul>
        <div className={s.actions}><Link className={s.button} href={`/productos#prod-card-${product.id}`}>{t("Explorar el producto", "Explore the product")}</Link>
          {product.externalUrl && <a className={s.textLink} href={product.externalUrl} target="_blank" rel="noopener noreferrer">{t("Visitar sitio del producto", "Visit product website")}</a>}</div></div>
      {product.imageSeed === "pos_system" && <figure><Image src="/assets/cases/bwp-retail-pos.png" width={1100} height={690} sizes="(max-width: 740px) 90vw, 46vw" alt={t("Interfaz de caja de BWP Retail POS", "BWP Retail POS checkout interface")} /></figure>}
    </section>}
    <section className={s.catalog}><div className={`${s.container} ${s.section}`}>
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>{t("Modelos de colaboración", "Engagement models")}</p><h2>{t("El alcance que necesita su equipo", "An engagement that fits your team")}</h2></div></div>
      <div className={s.outcomes}>{c.delivery.map(([name, text]) => <div key={name}><h3>{name}</h3><p>{text}</p></div>)}</div>
    </div></section>
    <section className={`${s.container} ${s.section}`}>
      <div className={s.sectionHeading}><div><p className={s.eyebrow}>{t("Metodología", "Our approach")}</p><h2>{t("Del análisis al soporte", "From discovery to support")}</h2></div><Link className={s.textLink} href="/metodologia">{t("Ver la metodología", "See our approach")}</Link></div>
      <ol className={s.steps}>{c.steps.map(([name, text], i) => <li key={name}><span>{String(i + 1).padStart(2, "0")}</span><div><h3>{name}</h3><p>{text}</p></div></li>)}</ol>
      <details className={s.reasons}><summary>{t("Por qué las empresas trabajan con BWP", "Why businesses work with BWP")}</summary><ul>{c.reasons.map(reason => <li key={reason}>{reason}</li>)}</ul></details>
    </section>
    <section className={`${s.contact} ${s.section}`}><div className={`${s.container} ${s.contactLayout}`}><div><h2>{t("¿Qué proceso quiere mejorar?", "Which process would you like to improve?")}</h2><p className={s.contactText}>{t("Revisemos las aplicaciones, los datos y los equipos que ya utiliza.", "Let’s review the applications, data and equipment you already use.")}</p></div><Link href="/contacto" className={s.lightButton}>{t("Hablar con el equipo", "Contact our team")}</Link></div></section>
  </div>;
}
