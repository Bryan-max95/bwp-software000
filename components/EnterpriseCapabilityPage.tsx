import Link from "next/link";
import { getLanguage } from "@/lib/server/language";
import type { EnterpriseCapability } from "@/lib/enterpriseCapabilities";
import { englishCapabilities } from "@/lib/enterprise-capabilities-en";

export default async function EnterpriseCapabilityPage({ capability }: { capability: EnterpriseCapability }) {
  const en = await getLanguage() === "en";
  const item = en ? englishCapabilities[capability.slug] : capability;
  const contact = `/contacto?service=${encodeURIComponent(item.shortTitle)}`;
  const wrap = "mx-auto max-w-6xl px-5 sm:px-8";
  const section = wrap + " py-14 md:py-20";
  return <div className="bg-white text-slate-900">
    <section className="bg-slate-950 text-white">
      <div className={section}>
        <p className="text-sm font-semibold text-red-300">{item.shortTitle}</p>
        <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight md:text-6xl">{item.title}</h1>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-slate-300">{item.summary}</p>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <Link className="rounded bg-white px-5 py-3 font-bold text-slate-950" href={contact}>{en ? "Discuss your project" : "Consultar sobre un proyecto"}</Link>
          <Link className="font-semibold underline underline-offset-4" href="/casos-de-exito">{en ? "Explore case studies" : "Ver casos de éxito"}</Link>
        </div>
      </div>
    </section>
    <section className={section}>
      <h2 className="max-w-3xl text-3xl font-semibold">{item.positioningTitle}</h2>
      <p className="mt-4 max-w-3xl text-lg text-slate-600">{item.positioning}</p>
      <div className="mt-8 grid gap-6 sm:grid-cols-2">{item.principles.map(part =>
        <article className="border-t border-slate-300 pt-4" key={part.title}><h3 className="text-xl font-semibold">{part.title}</h3><p className="mt-2 text-slate-600">{part.text}</p></article>
      )}</div>
    </section>
    <section className="bg-slate-50"><div className={section}>
      <h2 className="text-3xl font-semibold">{en ? "What we can deliver" : "Alcance del servicio"}</h2>
      <div className="mt-7 grid gap-6 md:grid-cols-3">{item.capabilities.map(part =>
        <article key={part.title}><h3 className="text-xl font-semibold">{part.title}</h3><p className="mt-2 text-slate-600">{part.text}</p></article>
      )}</div>
    </div></section>
    <section className={section}>
      <h2 className="text-3xl font-semibold">{en ? "How we work" : "Cómo trabajamos"}</h2>
      <ol className="mt-6 divide-y divide-slate-200">{item.phases.map((part, index) =>
        <li className="grid gap-2 py-5 md:grid-cols-[minmax(0,1fr)_2fr] md:gap-8" key={part.title}>
          <h3 className="text-lg font-semibold"><span className="mr-3 text-red-800">{index + 1}.</span>{part.title}</h3>
          <p className="text-slate-600">{part.text}</p>
        </li>
      )}</ol>
      <div className="mt-12 grid gap-10 border-t border-slate-300 pt-9 md:grid-cols-2">
        <div><h2 className="text-2xl font-semibold">{en ? "Deliverables" : "Entregables"}</h2><ul className="mt-4 list-inside list-disc space-y-1 text-slate-600">{item.deliverables.map(value => <li key={value}>{value}</li>)}</ul></div>
        <div><h2 className="text-2xl font-semibold">{en ? "Technology and integrations" : "Tecnologías e integraciones"}</h2><p className="mt-4 leading-loose text-slate-600">{item.technologies.join(" · ")}</p><Link className="mt-5 inline-block font-semibold text-red-800 underline underline-offset-4" href="/seguridad">{en ? "Security and continuity" : "Seguridad y continuidad"}</Link></div>
      </div>
    </section>
    <section className="bg-slate-900 text-white"><div className={section}><h2 className="max-w-3xl text-3xl font-semibold">{item.ctaTitle}</h2><p className="mt-4 max-w-3xl text-slate-300">{item.ctaText}</p><Link href={contact} className="mt-6 inline-block rounded bg-white px-5 py-3 font-semibold text-slate-950">{en ? "Contact our team" : "Contactar al equipo"}</Link></div></section>
  </div>;
}
