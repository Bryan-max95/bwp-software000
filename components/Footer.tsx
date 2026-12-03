"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLanguage } from "./LanguageProvider";
import { mainNavigation } from "@/lib/navigation";

export default function Footer() {
  const pathname = usePathname();
  const { language } = useLanguage();
  if (pathname.startsWith("/host99") || pathname.startsWith("/admin")) return null;
  const en = language === "en";
  return <footer id="bwp-footer" className="site-footer">
    <div className="footer-inner">
      <div className="footer-columns">
        <div className="footer-intro">
          <Link href="/" className="footer-brand">BWP <span>Software</span></Link>
          <p>{en ? "Business software engineering from Roatán, Honduras." : "Ingeniería de software empresarial desde Roatán, Honduras."}</p>
        </div>
        <div><h2>{en ? "Explore" : "Explorar"}</h2>
          {mainNavigation.map(item => <Link key={item[0]} href={item[0]}>{item[en ? 2 : 1]}</Link>)}
          <Link href="/industrias">{en ? "Industries" : "Industrias"}</Link>
          <Link href="/productos">{en ? "Products" : "Productos"}</Link>
        </div>
        <div><h2>{en ? "Company" : "Compañía"}</h2>
          <Link href="/socios">{en ? "Leadership" : "Liderazgo"}</Link>
          <Link href="/metodologia">{en ? "Our approach" : "Metodología"}</Link>
          <Link href="/seguridad">{en ? "Security" : "Seguridad"}</Link>
          <Link href="/soporte">{en ? "Support" : "Soporte"}</Link>
          <Link href="/faq">{en ? "Frequently asked questions" : "Preguntas frecuentes"}</Link>
        </div>
        <div><h2>{en ? "Contact" : "Contacto"}</h2>
          <a href="mailto:bwpsoporte@gmail.com">bwpsoporte@gmail.com</a>
          <a href="tel:+50488285822">+504 8828-5822</a>
          <a href="https://wa.me/50488285822">WhatsApp</a>
          <Link href="/contacto">{en ? "Request a quote" : "Solicitar cotización"}</Link>
        </div>
      </div>
      <div className="footer-bottom">
        <a className="certification" href="https://bwpentesting.com" target="_blank" rel="noopener noreferrer">
          <Image src="/assets/brand/bwp-pentesting-sello.webp" alt="" width={56} height={56} />
          <span><strong>{en ? "Security certification" : "Certificación de seguridad"}</strong><span>BWP Pentesting</span></span>
        </a>
        <div className="footer-legal"><span>© {new Date().getFullYear()} BWP Software</span>
          <Link href="/privacidad">{en ? "Privacy" : "Privacidad"}</Link>
          <Link href="/terminos">{en ? "Terms" : "Términos"}</Link>
          <Link href="/privacidad#cookies">Cookies</Link>
        </div>
      </div>
    </div>
  </footer>;
}
