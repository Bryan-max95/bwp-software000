"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import styles from "@/app/home.module.css";

const copy = {
  es: {
    discipline: "Ingeniería de software",
    headline: "Software a la medida",
    emphasis: "de su operación.",
    introduction: "Creamos aplicaciones web, móviles y de escritorio que conectan ventas, inventario y administración con los sistemas que su equipo ya utiliza.",
    contact: "Hablemos de su proyecto",
    portfolio: "Ver casos de éxito",
    photo: "Una persona escanea un producto en un mostrador junto al sistema de ventas.",
  },
  en: {
    discipline: "Software engineering",
    headline: "Software built around",
    emphasis: "your business.",
    introduction: "We build web, mobile, and desktop applications that connect sales, inventory, and back-office work with the systems your team already uses.",
    contact: "Discuss your project",
    portfolio: "Explore our work",
    photo: "A retail worker scans a product at the counter beside a point-of-sale system.",
  },
};

export default function HomeHero() {
  const { language } = useLanguage();
  const t = copy[language];

  return (
    <section className={styles.hero} id="home-hero" aria-labelledby="home-headline">
      <div className={`${styles.container} ${styles.heroGrid}`}>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>{t.discipline}</p>
          <h1 id="home-headline" className={styles.headline}>
            {t.headline} <em>{t.emphasis}</em>
          </h1>
          <p className={styles.introduction}>{t.introduction}</p>
          <div className={styles.actions}>
            <Link className={styles.button} href="/contacto">{t.contact}</Link>
            <Link className={styles.textLink} href="/casos-de-exito">{t.portfolio}</Link>
          </div>
        </div>
        <div className={styles.photo}>
          <Image src="/assets/retail-counter.webp" alt={t.photo} fill priority sizes="(max-width: 739px) 100vw, (max-width: 1370px) 48vw, 620px" />
        </div>
      </div>
    </section>
  );
}
