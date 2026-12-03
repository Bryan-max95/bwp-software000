"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/LanguageProvider";
import { useClientCases } from "@/hooks/use-client-cases";
import type { BWPClientCase } from "@/lib/data";

const wrap = "max-w-7xl mx-auto px-5 sm:px-8";
const eyebrow = "text-sm font-semibold uppercase tracking-[.10em] text-red-800";

function ClientStudy({ item, en }: { item: BWPClientCase; en: boolean }) {
  const image = item.logoDataUrl || item.coverImage;
  const stack = Array.from(new Set([...(item.integrations ?? []), ...item.technologies]));
  return <article id={item.id} className="scroll-mt-24 grid gap-9 border-t border-slate-300 py-12 lg:grid-cols-12 lg:py-16">
    <div className="lg:col-span-4"><div className="flex items-center gap-5">
      <div className="grid size-24 shrink-0 place-items-center overflow-hidden border border-slate-200 bg-white p-2">
        {image ? <Image src={image} alt="" width={160} height={160} unoptimized className="size-full object-contain"/> : <span className="text-3xl font-bold">{item.logoLetter}</span>}
      </div><div><h3 className="text-2xl font-bold">{item.companyName}</h3><p className="mt-1 text-sm text-slate-600">{item.industry}</p></div></div>
      {stack.length > 0 && <div className="mt-7"><h4 className="font-semibold">{en ? "Integrations and platform" : "Integraciones y plataforma"}</h4><ul className="mt-3 flex flex-wrap gap-2">{stack.map(tag => <li key={tag} className="border border-slate-200 bg-white px-2.5 py-1 text-sm">{tag}</li>)}</ul></div>}</div>
    <div className="lg:col-span-8 lg:border-l lg:border-slate-200 lg:pl-10">
      <h4 className={eyebrow}>{item.projectTitle}</h4><p className="mt-4 text-lg leading-relaxed text-slate-700">{item.description}</p>
      {(item.challenge || item.solution) && <div className="mt-7 grid gap-6 md:grid-cols-2">{[[en ? "The operational challenge" : "El reto operativo",item.challenge],[en ? "The BWP solution" : "La solución BWP",item.solution]].map(([label,value]) => value && <div key={label}><h4 className="font-semibold">{label}</h4><p className="mt-2 text-slate-600">{value}</p></div>)}</div>}
      {!!item.capabilities?.length && <ul className="mt-6 grid list-inside list-disc gap-2 text-slate-700 marker:text-red-800 sm:grid-cols-2">{item.capabilities.map(value => <li key={value}>{value}</li>)}</ul>}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 bg-slate-950 p-6 text-white"><div className="max-w-xl"><h4 className="text-sm font-semibold uppercase tracking-wider text-rose-300">{en ? "Operational outcome" : "Resultado operativo"}</h4><p className="mt-2">{item.result}</p></div><Link className="font-semibold underline underline-offset-4" href="/contacto">{en ? "Discuss a project" : "Evaluar un proyecto"}</Link></div>
      {item.testimonial?.text && <blockquote className="mt-5 border-l-2 border-red-800 pl-4"><p>{item.testimonial.text}</p><cite>{[item.testimonial.author,item.testimonial.role].filter(Boolean).join(" · ")}</cite></blockquote>}
    </div>
  </article>;
}

export default function CaseStudies() {
  const en = useLanguage().language === "en";
  const projects = useClientCases();
  const clients = projects.filter(item => item.caseType !== "PRIVATE_PLATFORM");
  const platforms = projects.filter(item => item.caseType === "PRIVATE_PLATFORM");
  return <div className="bg-[#f7f7f5] text-slate-950">
    <header className="bg-slate-950 py-20 text-white"><div className={`${wrap} grid items-end gap-10 lg:grid-cols-12`}>
      <div className="lg:col-span-8"><p className="text-sm font-semibold uppercase tracking-[.15em] text-rose-300">{en ? "Case studies / Applied engineering" : "Casos de éxito / Ingeniería aplicada"}</p>
        <h1 className="mt-5 text-5xl font-semibold leading-[1.02] lg:text-7xl">{en ? "Platforms that connect businesses, data and external systems." : "Plataformas que conectan negocio, datos y terceros."}</h1>
        <p className="mt-6 max-w-3xl text-lg text-slate-300">{en ? "Explore how we turn commercial, tax and operational workflows into integrated software. Each case describes the implementation and its outcome." : "Conozca cómo convertimos procesos comerciales, fiscales y operativos en software integrado. Cada caso presenta la implementación y su resultado en la operación."}</p></div>
      <div className="grid grid-cols-2 gap-px bg-slate-700 lg:col-span-4">{[[clients.length,en ? "Client projects" : "Proyectos de clientes"],[platforms.length,en ? "Private platforms" : "Plataformas privadas"]].map(([n,label]) => <div key={label} className="bg-slate-900 p-5"><strong className="block text-4xl">{n}</strong><span className="mt-2 block text-sm text-slate-300">{label}</span></div>)}</div></div></header>
    <section className={`${wrap} py-16`}><div className="mb-9 grid gap-5 lg:grid-cols-12"><p className={`${eyebrow} lg:col-span-4`}>{en ? "Client implementations" : "Implementaciones para clientes"}</p><h2 className="text-3xl font-bold lg:col-span-8 lg:text-5xl">{en ? "From an operational need to a connected solution" : "De la necesidad operativa a una solución conectada"}</h2></div>
      {clients.map(item => <ClientStudy key={item.id} item={item} en={en}/>)}</section>
    {platforms.length > 0 && <section className="border-y border-slate-200 bg-white"><div className={`${wrap} py-16`}><p className={eyebrow}>{en ? "Private software by subscription" : "Software privado por suscripción"}</p><h2 className="mt-4 max-w-4xl text-4xl font-bold md:text-5xl">{en ? "Platforms built for specialized operations" : "Sistemas construidos para operaciones especializadas"}</h2><div className="mt-10 grid gap-6 lg:grid-cols-2">{platforms.map(item => <article id={item.id} key={item.id} className="scroll-mt-24 overflow-hidden border border-slate-200 bg-[#f8f8f6]">
      {item.coverImage && <div className="relative aspect-video bg-slate-900"><Image src={item.coverImage} fill alt={item.companyName} unoptimized={/^(data:|https?:)/.test(item.coverImage)} sizes="(max-width:1024px) 95vw, 50vw" className="object-cover object-top"/></div>}
      <div className="p-7"><p className={eyebrow}>{item.commercialModel}</p><h3 className="mt-3 text-2xl font-bold">{item.companyName}</h3><p className="mt-3 text-slate-600">{item.description}</p><ul className="mt-4 flex flex-wrap gap-2">{item.capabilities?.map(tag => <li className="border border-slate-200 bg-white px-2.5 py-1 text-sm" key={tag}>{tag}</li>)}</ul></div></article>)}</div></div></section>}
    <section className={`${wrap} py-14`}><div className="flex flex-wrap items-center justify-between gap-6 bg-gradient-to-r from-red-950 to-blue-950 p-8 text-white"><h2 className="max-w-3xl text-3xl font-bold">{en ? "Does your operation need to connect with another platform?" : "¿Su operación también necesita conectarse con otra plataforma?"}</h2><Link className="bg-white px-5 py-3 font-semibold text-slate-950" href="/contacto">{en ? "Discuss your needs" : "Presentar necesidad"}</Link></div></section>
  </div>;
}
