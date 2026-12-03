"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { usePublishedCatalog } from "@/hooks/use-published-catalog";
import { translateCatalogText } from "@/lib/catalog-language";
import { INITIAL_PRODUCTS } from "@/lib/data";
import styles from "../catalog.module.css";

const copy = {
  es: {
    label: "Productos", title: "Software listo para implementar",
    intro: "Además del desarrollo a la medida, ofrecemos productos mantenidos por BWP Software. Explore sus funciones y solicite una demostración para su equipo.",
    features: "Funciones principales", companies: "Empresas que pueden utilizarlo",
    register: "Pantalla de punto de venta", dashboard: "Panel de administración", demo: "Solicitar demostración", quote: "Solicitar cotización", website: "Sitio del producto",
    empty: "Consulte al equipo sobre los productos disponibles.", contact: "Contactar al equipo",
  },
  en: {
    label: "Products", title: "Software ready to deploy",
    intro: "Alongside custom development, we offer products built and maintained by BWP Software. Explore the features and request a demonstration for your team.",
    features: "Key features", companies: "Who it’s for",
    register: "Point-of-sale screen", dashboard: "Management dashboard", demo: "Request a demo", quote: "Request a quote", website: "Product website",
    empty: "Contact our team for current product availability.", contact: "Contact our team",
  },
};

export default function ProductosPage() {
  const { language } = useLanguage();
  const t = copy[language];
  const products = usePublishedCatalog("products", INITIAL_PRODUCTS);
  const local = (value: string) => translateCatalogText(value, language);

  return (
    <div className={styles.page} id="productos-page-container" data-global-motion="off">
      <header className={styles.hero}>
        <div className={styles.wrap}>
          <p className={styles.kicker}>{t.label}</p><h1>{t.title}</h1><p className={styles.lead}>{t.intro}</p>
        </div>
      </header>
      <div className={`${styles.wrap} ${styles.block}`} id="products-catalog-list">
        {products.map(product => (
          <article key={product.id} id={`prod-card-${product.id}`} className={styles.product}>
            <h2 className={styles.title}>{local(product.title)}</h2><p className={styles.lead}>{local(product.description)}</p>
            {product.imageSeed === "pos_system" && (
              <div className={styles.gallery}>
                {[
                  ["/assets/cases/bwp-retail-pos.png", t.register],
                  ["/assets/cases/bwp-retail-dashboard.png", t.dashboard],
                ].map(([src, caption]) => (
                  <figure key={src}>
                    <Image src={src} alt={`${local(product.title)} · ${caption}`} width={1919} height={980} sizes="(max-width: 704px) 100vw, 50vw" />
                    <figcaption>{caption}</figcaption>
                  </figure>
                ))}
              </div>
            )}
            <div className={styles.row}>
              <div><h3>{t.features}</h3><ul className={styles.list}>{product.features.map(item => <li key={item}>{local(item)}</li>)}</ul></div>
              <div><h3>{t.companies}</h3><ul className={styles.list}>{product.targetCompanies.map(item => <li key={item}>{local(item)}</li>)}</ul></div>
            </div>
            <div className={styles.actions}>
              <Link href={`/contacto?product=${encodeURIComponent(product.title)}&action=demo`} className={styles.button}>{t.demo}</Link>
              <Link href={`/contacto?product=${encodeURIComponent(product.title)}&action=cotizar`} className={styles.textLink}>{t.quote}</Link>
              {product.externalUrl && <a href={product.externalUrl} target="_blank" rel="noopener noreferrer" className={styles.textLink}>{t.website}</a>}
            </div>
          </article>
        ))}
        {products.length === 0 && <div><p className={styles.body}>{t.empty}</p><Link href="/contacto" className={styles.textLink}>{t.contact}</Link></div>}
      </div>
    </div>
  );
}
