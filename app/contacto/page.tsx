"use client";

import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { useLanguage } from "@/components/LanguageProvider";
import { addQuotationRequest, getStoredDataAsync, INITIAL_CONTACT_INFO } from "@/lib/data";
import { fields, localize, platforms, suggestedValues, validation } from "./form-content";

const defaults = {
  fullName: "", company: "", role: "", email: "", phone: "", cityCountry: "",
  companySize: "1-10 empleados", platform: "web", approxUsers: "1-5", approxBranches: "1", currentSystems: "",
  needsSapOne: false, expectedDate: "", authorized: false,
};
type FormData = typeof defaults & ReturnType<typeof suggestedValues>;
type TextField = keyof Omit<FormData, "authorized" | "needsSapOne">;
type ErrorKey = keyof typeof validation;
const fieldClass = "mt-1 w-full rounded-md border border-slate-300 bg-white px-3 py-2.5 text-base text-slate-950 placeholder:text-slate-500 focus-visible:outline-red-800";
const textButton = "font-semibold text-red-800 underline underline-offset-4 hover:text-red-950";
const submitClass = "rounded-md bg-red-800 px-6 py-3 font-semibold text-white hover:bg-red-900 disabled:opacity-70";
const inputIds: Record<keyof FormData, string> = {
  fullName: "form-full-name", company: "form-company", role: "form-role", email: "form-email", phone: "form-phone", cityCountry: "form-location",
  companySize: "form-company-size", platform: "form-platform", approxUsers: "form-users", approxBranches: "form-branches", currentSystems: "form-current-systems",
  needsSapOne: "form-sap-one", expectedDate: "form-expected-date", authorized: "form-auth", solutionType: "form-solution-type", industry: "form-industry", projectDescription: "form-description",
};

function ContactForm({ query }: { query: string }) {
  const { language } = useLanguage();
  const en = language === "en";
  const [contact, setContact] = useState(INITIAL_CONTACT_INFO);
  const [edits, setEdits] = useState<Partial<FormData>>({});
  const [showValidation, setShowValidation] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const sending = useRef(false);
  const form = { ...defaults, ...suggestedValues(new URLSearchParams(query), language), ...edits };

  useEffect(() => {
    let active = true;
    void getStoredDataAsync("contact_info", INITIAL_CONTACT_INFO).then(info => { if (active) setContact(info); });
    return () => { active = false; };
  }, []);

  function update<K extends keyof FormData>(key: K, value: FormData[K]) {
    setEdits(previous => ({ ...previous, [key]: value }));
  }

  const invalid: Record<ErrorKey, boolean> = {
    fullName: !form.fullName.trim(), company: !form.company.trim(), email: !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()),
    phone: !form.phone.trim(), cityCountry: !form.cityCountry.trim(),
    approxBranches: !!form.approxBranches && !/^[1-9]\d*$/.test(form.approxBranches),
    projectDescription: !form.projectDescription.trim(), expectedDate: !form.expectedDate, authorized: !form.authorized,
  };

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (sending.current) return;
    setShowValidation(true);
    const firstInvalid = (Object.keys(invalid) as ErrorKey[]).find(key => invalid[key]);
    if (firstInvalid) {
      document.getElementById(inputIds[firstInvalid])?.focus();
      return;
    }
    sending.current = true;
    setStatus("sending");
    const { authorized, ...request } = form;
    try {
      if (authorized) await addQuotationRequest(request);
      setStatus("sent");
    } catch {
      setStatus("failed");
    } finally {
      sending.current = false;
    }
  }

  function errorFor(key: keyof FormData) {
    return showValidation && key in invalid && invalid[key as ErrorKey] ? localize(validation[key as ErrorKey], language) : "";
  }

  function controlProps(key: TextField) {
    const error = errorFor(key);
    return {
      id: inputIds[key], name: key, value: form[key], className: fieldClass,
      required: key in validation && key !== "approxBranches",
      "aria-invalid": !!error,
      "aria-describedby": error ? `${inputIds[key]}-error` : undefined,
    };
  }

  function label(key: TextField) {
    const required = key in validation && key !== "approxBranches";
    return <label htmlFor={inputIds[key]} className="block text-sm font-semibold text-slate-800">{localize(fields[key], language)}{required && " *"}</label>;
  }

  function errorText(key: keyof FormData) {
    const error = errorFor(key);
    return error && <p id={`${inputIds[key]}-error`} className="mt-1 text-sm text-red-800">{error}</p>;
  }

  function input(key: TextField, type = "text", autoComplete?: string, placeholder?: string) {
    return <div>{label(key)}
      <input {...controlProps(key)} type={type} autoComplete={autoComplete} placeholder={placeholder} min={type === "number" ? 1 : undefined}
        onChange={event => update(key, event.target.value)} />{errorText(key)}
    </div>;
  }

  function select(key: TextField, options: ReadonlyArray<readonly [string, string]>) {
    return <div>{label(key)}<select {...controlProps(key)} onChange={event => update(key, event.target.value)}>
      {options.map(([value, title]) => <option key={value} value={value}>{title}</option>)}
    </select></div>;
  }

  const location = en && contact.location === INITIAL_CONTACT_INFO.location ? "Roatán, Bay Islands, Honduras" : contact.location;
  const phoneHref = `tel:${contact.phone.replace(/[^\d+]/g, "")}`;
  const whatsApp = (body: string) => `https://wa.me/${contact.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(body)}`;
  const emailHref = (subject: string, body = "") => `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  return <div id="contacto-page-container" className="min-h-screen bg-slate-50 py-14 md:py-20">
    <div className="mx-auto max-w-6xl px-5 md:px-8">
      <header className="mb-10 max-w-3xl">
        <h1 className="font-display text-4xl font-bold leading-tight tracking-tight text-slate-950 md:text-6xl">{en ? "Tell us about your project" : "Cuéntenos sobre su proyecto"}</h1>
        <p className="mt-5 text-lg leading-relaxed text-slate-600">{en ? "Tell us which process you want to improve, who uses it and how it works today. Our engineering team will review your requirements." : "Describa qué proceso desea mejorar, quién lo utiliza y cómo funciona hoy. Nuestro equipo de ingeniería revisará sus requerimientos."}</p>
      </header>
      {status === "sent" ? <section role="status" id="success-lead-dialog" className="max-w-2xl rounded-xl border border-slate-200 bg-white p-7 md:p-10">
        <h2 className="text-3xl font-semibold text-slate-950">{en ? "We received your request" : "Recibimos su solicitud"}</h2>
        <p className="mt-4 text-slate-700">{en ? `Our team will review the project for ${form.company} and follow up at ${form.email} or ${form.phone}.` : `Revisaremos el proyecto de ${form.company} y le contactaremos por correo a ${form.email} o por teléfono al ${form.phone}.`}</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <a className={textButton} target="_blank" rel="noopener noreferrer" href={whatsApp(en ? `Hello, I just submitted a project request for ${form.company}.` : `Hola, acabo de enviar una solicitud de proyecto para ${form.company}.`)}>{en ? "Follow up on WhatsApp" : "Dar seguimiento por WhatsApp"}</a>
          <button className={textButton} onClick={() => { setEdits({ industry: "", solutionType: "", projectDescription: "" }); setStatus("idle"); setShowValidation(false); }}>{en ? "Send another request" : "Enviar otra solicitud"}</button>
        </div>
      </section> : <div className="grid items-start gap-8 lg:grid-cols-[2fr_1fr]">
        <form id="quotation-form" noValidate onSubmit={submit} className="min-w-0 rounded-xl border border-slate-200 bg-white p-5 md:p-8">
          <p className="mb-5 text-sm text-slate-600">{en ? "Fields marked with * are required." : "Los campos con * son obligatorios."}</p>
          <fieldset className="min-w-0">
            <legend className="mb-5 text-2xl font-semibold text-slate-950">{en ? "Your details" : "Datos de contacto"}</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {input("fullName", "text", "name")}{input("company", "text", "organization")}
              {input("role", "text", "organization-title")}{input("email", "email", "email")}
              {input("phone", "tel", "tel")}{input("cityCountry", "text", undefined, "Roatán, Honduras")}
              {select("companySize", [["1-10 empleados", en ? "1–10 employees" : "1–10 empleados"], ["11-50 empleados", en ? "11–50 employees" : "11–50 empleados"], ["51-200 empleados", en ? "51–200 employees" : "51–200 empleados"], ["Más de 200 empleados", en ? "More than 200 employees" : "Más de 200 empleados"]])}
              {input("industry", "text", undefined, en ? "Retail, hospitality, logistics…" : "Comercio, hotelería, logística…")}
            </div>
          </fieldset>
          <fieldset className="mt-9 min-w-0 border-t border-slate-200">
            <legend className="mb-5 pr-3 text-2xl font-semibold text-slate-950">{en ? "Project details" : "Datos del proyecto"}</legend>
            <div className="grid gap-5 sm:grid-cols-2">
              {input("solutionType", "text", undefined, en ? "Inventory, invoicing, point of sale…" : "Inventario, facturación, punto de venta…")}
              {select("platform", platforms.map(([value, es, english]) => [value, en ? english : es]))}
              {select("approxUsers", [["1-5", "1–5"], ["6-20", "6–20"], ["21-100", "21–100"], ["Más de 100 usuarios", en ? "More than 100" : "Más de 100"]])}
              {input("approxBranches", "number")}
            </div>
            <div className="mt-5 space-y-5">
              {input("currentSystems", "text", undefined, "Excel, QuickBooks, SAP…")}
              <label className="flex items-start gap-3 text-base text-slate-700">
                <input id="form-sap-one" type="checkbox" checked={form.needsSapOne} onChange={event => update("needsSapOne", event.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-red-800" />
                {localize(fields.needsSapOne, language)}
              </label>
              <div>{label("projectDescription")}
                <textarea {...controlProps("projectDescription")} rows={4} onChange={event => update("projectDescription", event.target.value)}
                  placeholder={en ? "Describe the current workflow, its challenges and what you want to change." : "Describa cómo trabaja hoy, qué dificultades encuentra y qué desea cambiar."} />
                {errorText("projectDescription")}
              </div>
              {input("expectedDate", "date")}
              <p className="text-sm text-slate-600">{en ? "Have a document or logo to share? " : "¿Tiene un documento o logo para compartir? "}
                <a className={textButton} href={emailHref(en ? "Project documentation" : "Documentación del proyecto", form.company)}>{en ? "Send it by email" : "Envíelo por correo"}</a>.
              </p>
            </div>
          </fieldset>
          <div className="mt-7 border-t border-slate-200 pt-5">
            <label className="flex items-start gap-3 text-base text-slate-700">
              <input id="form-auth" type="checkbox" required checked={form.authorized} onChange={event => update("authorized", event.target.checked)} aria-invalid={!!errorFor("authorized")}
                aria-describedby={errorFor("authorized") ? "form-auth-error" : undefined} className="mt-1 h-5 w-5 shrink-0 accent-red-800" />{localize(fields.authorized, language)} *
            </label>
            {errorText("authorized")}
            {status === "failed" && <p role="alert" className="mt-4 text-red-800">{en ? "We couldn’t confirm receipt. Please try again or contact us by email." : "No pudimos confirmar la recepción. Intente de nuevo o contáctenos por correo."}</p>}
            <button type="submit" id="btn-submit-project" disabled={status === "sending"} className={submitClass + " mt-6"}>
              {status === "sending" ? (en ? "Sending…" : "Enviando…") : (en ? "Request a project review" : "Solicitar análisis del proyecto")}
            </button>
          </div>
        </form>
        <aside id="contact-info-sidebar" className="min-w-0 rounded-xl bg-slate-950 p-6 text-white md:p-8">
          <h2 className="text-2xl font-semibold">{en ? "Talk to our team" : "Hable con nuestro equipo"}</h2>
          <dl className="my-6 space-y-4 text-base">
            <div><dt className="text-sm text-slate-300">{en ? "Head office" : "Sede"}</dt><dd>{location}</dd></div>
            <div><dt className="text-sm text-slate-300">{en ? "Phone" : "Teléfono"}</dt><dd><a href={phoneHref}>{contact.phone}</a></dd></div>
            <div><dt className="text-sm text-slate-300">{en ? "Email" : "Correo electrónico"}</dt><dd><a className="break-words" href={`mailto:${contact.email}`}>{contact.email}</a></dd></div>
          </dl>
          <a className="inline-block rounded bg-white px-4 py-2.5 font-semibold text-slate-950" target="_blank" rel="noopener noreferrer" href={whatsApp(en ? "Hello, I’d like to discuss a software project for my business." : "Hola, quisiera conversar sobre un proyecto de software para mi empresa.")}>{en ? "Chat on WhatsApp" : "Escribir por WhatsApp"}</a>
          <a className="mt-4 block font-semibold underline underline-offset-4" href={emailHref(en ? "Project meeting request" : "Solicitud de reunión de proyecto", en ? "Hello, I’d like to schedule a meeting to discuss a software project." : "Hola, quisiera agendar una reunión para conversar sobre un proyecto de software.")}>{en ? "Request a meeting" : "Agendar una reunión"}</a>
        </aside>
      </div>}
    </div>
  </div>;
}

function ContactWithQuery() {
  const query = useSearchParams().toString();
  return <ContactForm key={query} query={query} />;
}

export default function ContactPage() {
  const { language } = useLanguage();
  return <Suspense fallback={<p className="p-8" role="status">{language === "en" ? "Loading form…" : "Cargando formulario…"}</p>}><ContactWithQuery /></Suspense>;
}
