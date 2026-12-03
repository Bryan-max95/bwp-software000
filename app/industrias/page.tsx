"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/LanguageProvider";
import { industriesEn, industriesEs, type IndustryContent } from "@/lib/industry-catalog";

const paths = {
  es: [
    ["Diagnóstico sectorial", "Identificamos los procesos, responsables y restricciones de su sector."],
    ["Diseño de operación", "Definimos los módulos, datos, permisos y reglas de negocio."],
    ["Integraciones", "Conectamos los equipos, el ERP, los pagos y los servicios externos."],
    ["Puesta en marcha", "Planificamos la migración, la capacitación y las siguientes mejoras."]
  ],
  en: [
    ["Industry assessment", "We identify the processes, people and constraints specific to your industry."],
    ["Operational design", "We define the modules, data, permissions and business rules."],
    ["Integration", "We connect devices, ERP software, payments and external services."],
    ["Rollout", "We plan migration, training and improvements after launch."]
  ]
};

function normalize(text: string) {
  return text.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim();
}

function matchesQuery(item: IndustryContent, query: string) {
  return [item.name, ...item.problems, ...item.solutions, ...item.modules, ...item.integrations, ...item.benefits]
    .some(text => normalize(text).includes(query));
}

export default function IndustriasPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const [selectedId, setSelectedId] = useState("retail");
  const [searchQuery, setSearchQuery] = useState("");
  const industries = en ? industriesEn : industriesEs;
  const query = normalize(searchQuery);
  const matches = new Set([...industriesEs, ...industriesEn].filter(item => matchesQuery(item, query)).map(item => item.id));
  const filtered = industries.filter(item => matches.has(item.id));
  const industry = filtered.find(item => item.id === selectedId) ?? filtered[0];
  const categoryLabels = {
    problems: en ? "Common challenges" : "Problemas frecuentes",
    solutions: en ? "Software solutions" : "Soluciones de software",
    modules: en ? "Recommended modules" : "Módulos recomendados",
    integrations: en ? "Integrations" : "Integraciones",
    benefits: en ? "Expected benefits" : "Beneficios esperados"
  };
  return (
    <div className="min-h-screen bg-white text-slate-950" id="industrias-page-container" data-global-motion="off">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8 md:py-20 lg:px-10">
        <header className="max-w-3xl">
          <p className="text-sm font-semibold text-red-800">BWP Software</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-tight md:text-6xl">{en ? "Industries we serve" : "Industrias que atendemos"}</h1>
          <p className="mt-5 text-lg text-slate-600">{en ? "Explore the operational challenges, software modules and integrations that matter to your industry." : "Explore los retos operativos, módulos de software e integraciones que necesita su sector."}</p>
        </header>
        <section className="mt-10 grid gap-8 border-t border-slate-200 pt-8 lg:grid-cols-[minmax(14rem,1fr)_2.4fr]">
          <div>
            <label htmlFor="search-industries-input" className="block font-semibold">{en ? "Find your industry" : "Busque su industria"}</label>
            <input type="search" id="search-industries-input" className="my-3 w-full rounded border border-slate-300 px-3 py-2 text-base" placeholder={en ? "Hotel, SAP, logistics…" : "Hotel, SAP, logística…"} value={searchQuery} onChange={event => setSearchQuery(event.target.value)} />
            <div id="industries-sidebar" aria-label={en ? "Industries" : "Industrias"} className="flex max-h-64 flex-col overflow-y-auto rounded border border-slate-200 p-1 md:max-h-[38rem]">
              {filtered.map(item => <button key={item.id} type="button" aria-controls="industry-detail-dashboard" aria-pressed={item.id === industry?.id} onClick={() => setSelectedId(item.id)} className={`rounded px-3 py-2 text-left text-base ${item.id === industry?.id ? "bg-slate-900 font-semibold text-white" : "text-slate-700 hover:bg-slate-100"}`}>{item.name}</button>)}
              {!filtered.length && <p role="status" className="p-3 text-slate-600">{en ? "No industries match your search." : "No se encontraron industrias."}</p>}
            </div>
          </div>
          <div id="industry-detail-dashboard">
            {industry && (
              <article className="rounded-lg border border-slate-200 p-5 sm:p-8">
                <h2 className="border-b border-slate-200 pb-5 text-3xl font-semibold">{industry.name}</h2>
                <div className="grid gap-7 py-7 sm:grid-cols-2">
                  {(Object.keys(categoryLabels) as (keyof typeof categoryLabels)[]).map(key => (
                    <section key={key}><h3 className="text-lg font-semibold">{categoryLabels[key]}</h3>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-slate-600">{industry[key].map(text => <li key={text}>{text}</li>)}</ul>
                    </section>
                  ))}
                </div>
                <Link href={`/contacto?industry=${encodeURIComponent(industriesEs.find(item => item.id === industry.id)!.name)}`} id="btn-quote-industry" className="inline-flex rounded bg-red-800 px-5 py-3 font-semibold text-white hover:bg-red-900">{en ? "Request a project estimate" : "Solicitar una cotización"}</Link>
              </article>
            )}
          </div>
        </section>
        <section className="mt-16 border-t border-slate-200 pt-8">
          <h2 className="text-3xl font-semibold">{en ? "From assessment to rollout" : "Del diagnóstico a la puesta en marcha"}</h2>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">{paths[language].map(([title, text]) => <div key={title}><h3 className="text-lg font-semibold">{title}</h3><p className="mt-2 text-slate-600">{text}</p></div>)}</div>
        </section>
      </div>
    </div>
  );
}
