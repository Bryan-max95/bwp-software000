import { getLanguage, pageMetadata } from "@/lib/server/language";

export function generateMetadata() {
  return pageMetadata("Términos y Condiciones | BWP Software",
    "Terms and conditions | BWP Software",
    "Condiciones generales de uso del sitio web informativo de BWP Software.",
    "Terms of use for the BWP Software website.");
}

export default async function TerminosPage() {
  const language = await getLanguage();
  const t = (es: string, en: string) => language === "en" ? en : es;

  const sections = [
    [t("Objeto del sitio", "Purpose of the website"), t("Este sitio presenta de forma general las capacidades, servicios, productos y formas de contacto de BWP Software. Su contenido es informativo y no constituye por sí mismo una oferta contractual.", "This site describes BWP Software’s capabilities, services, products and contact channels. Its content is informational and does not constitute a contractual offer on its own.")],
    [t("Propuestas y contratación", "Proposals and contracts"), t("El alcance, precio, plazo, entregables, licencias, soporte y demás condiciones de un proyecto se establecen únicamente en una propuesta o contrato aceptado por las partes.", "Project scope, price, timeline, deliverables, licensing, support and other terms are defined only in a proposal or contract accepted by both parties.")],
    [t("Uso permitido", "Permitted use"), t("El usuario se compromete a utilizar el sitio de manera lícita y a no intentar afectar su disponibilidad, acceder sin autorización a sistemas o introducir contenido malicioso.", "You agree to use this site lawfully and to avoid disrupting its availability, accessing systems without authorization or introducing malicious content.")],
    [t("Propiedad intelectual", "Intellectual property"), t("Las marcas, textos, diseños, código, demostraciones y materiales identificados en el sitio pertenecen a sus respectivos titulares. Su publicación no concede derechos de reproducción o explotación.", "Trademarks, text, designs, code, demonstrations and materials belong to their respective owners. Publication does not grant rights of reproduction or commercial use.")],
    [t("Información y disponibilidad", "Information and availability"), t("Procuramos mantener información clara y actualizada, pero las capacidades y características pueden evolucionar. La disponibilidad ininterrumpida del sitio no está garantizada.", "We aim to keep information clear and current. Capabilities and features can change, and continuous availability of the site is not guaranteed.")],
    [t("Contacto", "Contact"), t("Para preguntas relacionadas con estos términos puede escribir a info@bwpentesting.com o comunicarse al (+504) 8828-5822.", "For questions about these terms, email info@bwpentesting.com or call +504 8828-5822.")]
  ];

  return <div className="bg-slate-50 py-28"><article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><span className="text-xs font-bold text-red-700 uppercase tracking-widest">{t("Marco legal del sitio", "Website policies")}</span><h1 className="text-4xl font-extrabold text-slate-900 mt-3">{t("Términos y Condiciones", "Terms and conditions")}</h1><p className="text-slate-500 mt-3">{t("Última actualización: 20 de julio de 2026", "Last updated July 20, 2026")}</p><div className="bg-white border border-slate-200 rounded-2xl p-7 lg:p-10 mt-10 space-y-9">{sections.map(([title,text])=><section key={title}><h2 className="text-xl font-bold text-slate-900">{title}</h2><p className="text-slate-600 leading-relaxed mt-3">{text}</p></section>)}</div><p className="text-xs text-slate-500 mt-6">{t("Este contenido es una base informativa y debe validarse con asesoría legal antes de una publicación comercial definitiva.", "This information should be reviewed by legal counsel before final commercial publication.")}</p></article></div>
}
