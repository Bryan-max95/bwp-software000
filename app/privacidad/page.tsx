import { getLanguage, pageMetadata } from "@/lib/server/language";

export function generateMetadata() {
  return pageMetadata("Política de Privacidad | BWP Software",
    "Privacy policy | BWP Software",
    "Información sobre el tratamiento de datos personales en el sitio web de BWP Software.",
    "How BWP Software handles information submitted through its website.");
}

export default async function PrivacidadPage() {
  const language = await getLanguage();
  const t = (es: string, en: string) => language === "en" ? en : es;

  const sections = [
    [t("Información que recopilamos", "Information we collect"), t("Podemos recibir los datos que usted proporciona en formularios de contacto o cotización, como nombre, empresa, cargo, correo, teléfono y detalles generales de su necesidad. Evite incluir contraseñas, datos financieros u otra información sensible en los campos abiertos.", "We may receive information you provide through contact or quote forms, such as your name, company, role, email, phone number and project details. Please keep passwords, financial data and other sensitive information out of open text fields.")],
    [t("Finalidad del tratamiento", "How we use information"), t("Utilizamos la información para responder consultas, evaluar solicitudes, preparar propuestas, coordinar reuniones y mantener comunicaciones relacionadas con una relación comercial solicitada por usted.", "We use this information to answer questions, assess requests, prepare proposals, schedule meetings and communicate about a business relationship you requested.")],
    [t("Conservación y protección", "Retention and protection"), t("Conservamos la información durante el tiempo razonablemente necesario para atender la solicitud y cumplir obligaciones aplicables. Aplicamos medidas organizativas y técnicas acordes con la naturaleza de la información.", "We retain information for as long as reasonably necessary to handle your request and meet applicable obligations. We apply organizational and technical safeguards appropriate to the information.")],
    [t("Terceros y enlaces externos", "Third parties and external links"), t("No comercializamos sus datos personales. El sitio puede enlazar servicios externos, como WhatsApp o sitios de productos, sujetos a sus propias políticas de privacidad.", "We do not sell your personal information. Links to external services, including WhatsApp and product websites, are subject to those services’ own privacy policies.")],
    [t("Sus derechos y contacto", "Your rights and how to contact us"), t("Puede solicitar información, corrección o eliminación de sus datos escribiendo a info@bwpentesting.com. La solicitud podrá requerir validación razonable de identidad.", "You can request access, correction or deletion of your information by emailing info@bwpentesting.com. We may need to take reasonable steps to verify your identity.")],
    ["Cookies", t("El sitio puede utilizar almacenamiento técnico o tecnologías necesarias para recordar preferencias y permitir funciones. Cualquier herramienta analítica o publicitaria adicional deberá identificarse y configurarse antes de su uso.", "The site may use technical storage to remember preferences and enable features. Any additional analytics or advertising tools must be identified and configured before use.")]
  ];

  return <div className="bg-slate-50 py-28"><article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8"><span className="text-xs font-bold text-red-700 uppercase tracking-widest">{t("Marco legal del sitio", "Website policies")}</span><h1 className="text-4xl font-extrabold text-slate-900 mt-3">{t("Política de Privacidad", "Privacy policy")}</h1><p className="text-slate-500 mt-3">{t("Última actualización: 20 de julio de 2026", "Last updated July 20, 2026")}</p><div className="bg-white border border-slate-200 rounded-2xl p-7 lg:p-10 mt-10 space-y-9">{sections.map(([title,text])=><section key={title} id={title === "Cookies" ? "cookies" : undefined}><h2 className="text-xl font-bold text-slate-900">{title}</h2><p className="text-slate-600 leading-relaxed mt-3">{text}</p></section>)}</div><p className="text-xs text-slate-500 mt-6">{t("Este texto describe las prácticas generales del sitio y debe revisarse con asesoría legal según las operaciones y jurisdicciones aplicables a la empresa.", "This policy describes the site’s general practices and should be reviewed with legal counsel for the company’s operations and applicable jurisdictions.")}</p></article></div>
}
