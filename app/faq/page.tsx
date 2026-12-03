"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { useLanguage } from "@/components/LanguageProvider";
import { getStoredDataAsync, INITIAL_FAQS, INITIAL_CONTACT_INFO } from "@/lib/data";
import { getQuestion } from "./questions";

function normalize(text: string) {
  return text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

export default function FAQPage() {
  const { language } = useLanguage();
  const en = language === "en";
  const [faqs, setFaqs] = useState(INITIAL_FAQS);
  const [contact, setContact] = useState(INITIAL_CONTACT_INFO);
  const [query, setQuery] = useState("");
  const [openId, setOpenId] = useState<string | null>("faq-1");

  useEffect(() => {
    let active = true;
    void getStoredDataAsync("faqs", INITIAL_FAQS).then(items => { if (active) setFaqs(items); });
    void getStoredDataAsync("contact_info", INITIAL_CONTACT_INFO).then(info => { if (active) setContact(info); });
    return () => { active = false; };
  }, []);

  const questions = faqs.filter(faq => faq.active).sort((a, b) => a.order - b.order).map(faq => getQuestion(faq, language));
  function matches(item: (typeof questions)[number], search: string) {
    return normalize(item.question + " " + item.answer).includes(normalize(search));
  }
  const filtered = questions.filter(item => matches(item, query));
  const chatText = en ? "Hello, I have a question about a software project." : "Hola, tengo una pregunta sobre un proyecto de software.";

  return (
    <div id="faq-page-container" className="min-h-screen bg-slate-50 py-14 md:py-20">
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <header className="max-w-2xl">
          <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">{en ? "Frequently asked questions" : "Preguntas frecuentes"}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-600">{en ? "Find answers about custom software, integrations, project costs and support." : "Resuelva sus dudas sobre desarrollo a medida, integraciones, costos y soporte."}</p>
        </header>
        <label htmlFor="search-faq-input" className="mt-9 block font-semibold text-slate-900">{en ? "Search questions and answers" : "Buscar en preguntas y respuestas"}</label>
        <input type="search" id="search-faq-input" value={query}
          onChange={event => {
            const next = event.target.value;
            setQuery(next);
            if (next.trim()) setOpenId(questions.find(item => matches(item, next))?.id ?? null);
          }}
          placeholder={en ? "Try SAP, pricing or support" : "Pruebe con SAP, precio o soporte"}
          className="mt-2 mb-8 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-slate-900 focus-visible:outline-red-800" />
        <div id="faq-accordions-list" className="border-t border-slate-300">
          {filtered.map(faq => (
            <div key={faq.id} id={`faq-accordion-${faq.id}`} className="border-b border-slate-300">
              <h2>
                <button onClick={() => setOpenId(openId === faq.id ? null : faq.id)} aria-expanded={openId === faq.id}
                  aria-controls={`answer-${faq.id}`} className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-semibold leading-snug text-slate-900 hover:text-red-800">
                  <span lang={faq.questionLang}>{faq.question}</span>
                  <ChevronDown aria-hidden="true" className={`h-5 w-5 shrink-0 transition-transform ${openId === faq.id ? "rotate-180" : ""}`} />
                </button>
              </h2>
              <p id={`answer-${faq.id}`} hidden={openId !== faq.id} lang={faq.answerLang} className="max-w-3xl whitespace-pre-line pb-6 leading-relaxed text-slate-600">{faq.answer}</p>
            </div>
          ))}
          {!filtered.length && (
            <div role="status" className="py-8">
              <p>{en ? "No questions match your search." : "No encontramos preguntas que coincidan con su búsqueda."}</p>
              <button type="button" onClick={() => setQuery("")} className="mt-2 font-semibold text-red-800 underline">{en ? "Show all questions" : "Ver todas las preguntas"}</button>
            </div>
          )}
        </div>
        <section id="faq-cta-footer" className="mt-12 rounded-xl bg-slate-950 p-7 text-white md:p-10">
          <h2 className="text-2xl font-bold">{en ? "Have another question?" : "¿Tiene otra pregunta?"}</h2>
          <p className="mt-2 text-base text-slate-200">{en ? "Talk through your project with our technical team on a free 15-minute call." : "Converse sobre su proyecto con nuestro equipo técnico en una llamada gratuita de 15 minutos."}</p>
          <div className="mt-5 flex flex-wrap items-center gap-5">
            <Link href="/contacto" className="rounded bg-white px-5 py-3 font-semibold text-slate-950 hover:bg-slate-100">{en ? "Contact our team" : "Contactar al equipo"}</Link>
            <a href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(chatText)}`} target="_blank" rel="noopener noreferrer" className="py-3 font-semibold underline underline-offset-4">{en ? "Chat on WhatsApp" : "Escribir por WhatsApp"}</a>
          </div>
        </section>
      </div>
    </div>
  );
}
