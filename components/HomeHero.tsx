"use client";

import Link from "next/link";
import Image from "next/image";
import { useLanguage } from "@/components/LanguageProvider";
import s from "@/app/home.module.css";

export default function HomeHero() {
  const en = useLanguage().language === "en";
  return <section className={s.hero} id="home-hero">
    <div className={`${s.container} ${s.heroGrid}`}>
      <div className={s.heroCopy}>
        <p className={s.eyebrow}>{en ? "Enterprise software engineering" : "Ingeniería de software empresarial"}</p>
        <h1 id="home-headline" className={s.headline}>{en ? "Software for the way " : "Software para la operación "}<em>{en ? "your business runs." : "de su empresa."}</em></h1>
        <p className={s.introduction}>{en ? "We design and connect web, mobile and desktop platforms for sales, inventory, accounting and field operations. Your teams share data across the systems they already use." : "Diseñamos y conectamos plataformas web, móviles y de escritorio para ventas, inventario, contabilidad y trabajo de campo. Sus equipos comparten información entre los sistemas que ya utilizan."}</p>
        <div className={s.actions}><Link className={s.button} href="/contacto">{en ? "Discuss your project" : "Hablemos de su plataforma"}</Link><a className={s.textLink} href="#plataforma">{en ? "Explore the platform" : "Conocer la plataforma"}</a></div>
      </div>
      <div className={s.photo}><Image src="/assets/centro-integracion-bwp.webp" alt={en ? "BWP Software connects APIs, databases, payment gateways, ERP, cloud services, analytics, notifications and webhooks" : "BWP Software conecta APIs, bases de datos, pasarelas de pago, ERP, servicios en la nube, analítica, notificaciones y webhooks"} fill priority sizes="(max-width:740px) 92vw, 50vw" /></div>
    </div>
  </section>;
}
