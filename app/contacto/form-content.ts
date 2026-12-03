import { translateCatalogText } from "@/lib/catalog-language";
import { INITIAL_SERVICES, INITIAL_SOLUTIONS, INITIAL_PRODUCTS } from "@/lib/data";
import { industriesEs, industriesEn } from "@/lib/industry-catalog";
import type { Language } from "@/lib/language";

type Pair = readonly [string, string];

export const fields = {
  fullName: ["Nombre completo", "Full name"],
  company: ["Empresa", "Company"],
  role: ["Cargo", "Job title"],
  email: ["Correo electrónico", "Email address"],
  phone: ["Teléfono o WhatsApp", "Phone or WhatsApp"],
  cityCountry: ["Ciudad y país", "City and country"],
  companySize: ["Tamaño de la empresa", "Company size"],
  industry: ["Sector", "Industry"],
  solutionType: ["Solución de interés", "Solution of interest"],
  platform: ["Plataforma", "Target platform"],
  approxUsers: ["Usuarios previstos", "Expected users"],
  approxBranches: ["Número de sucursales", "Number of locations"],
  currentSystems: ["Sistemas actuales", "Current systems"],
  needsSapOne: ["Necesitamos integración con SAP Business One", "We need integration with SAP Business One"],
  projectDescription: ["¿Qué necesita resolver?", "What would you like to solve?"],
  expectedDate: ["Fecha estimada de inicio", "Estimated start date"],
  authorized: ["Autorizo a BWP Software a contactarme por teléfono o correo sobre este proyecto.", "I authorize BWP Software to contact me by phone or email about this project."],
} as const;

export const validation = {
  fullName: ["Ingrese su nombre completo.", "Enter your full name."],
  company: ["Ingrese el nombre de su empresa.", "Enter your company name."],
  email: ["Ingrese un correo electrónico válido.", "Enter a valid email address."],
  phone: ["Ingrese un número de teléfono.", "Enter a phone number."],
  cityCountry: ["Ingrese su ciudad y país.", "Enter your city and country."],
  approxBranches: ["Ingrese una cantidad entera mayor que cero.", "Enter a whole number greater than zero."],
  projectDescription: ["Describa brevemente su proyecto.", "Briefly describe your project."],
  expectedDate: ["Indique la fecha estimada de inicio.", "Choose an estimated start date."],
  authorized: ["Autorice el contacto para enviar su solicitud.", "Give us permission to contact you to send the request."],
} as const;

export const platforms = [
  ["web", "Web", "Web"],
  ["escritorio", "Escritorio Windows", "Windows desktop"],
  ["movil", "Móvil", "Mobile"],
  ["integracion", "Integración por API", "API integration"],
  ["hibrido", "Híbrida", "Hybrid"],
] as const;

export function localize(pair: Pair, language: Language) {
  return pair[language === "en" ? 1 : 0];
}

const additionalTopics: Pair[] = [
  ["Análisis de seguridad", "Security assessment"],
  ["DevOps y operación Cloud", "DevOps and cloud operations"],
  ["Data Engineering y Business Intelligence", "Data engineering and business intelligence"],
  ["Modernización de sistemas Legacy", "Legacy system modernization"],
  ["Centro de Integraciones", "Integration center"],
  ["Desarrollo de plataformas SaaS", "SaaS platform development"],
  ["Ingeniería de alto rendimiento", "Performance engineering"],
  ["Consultoría y transformación digital", "Consulting and digital transformation"],
];

const topics: Pair[] = [
  ...additionalTopics,
  ...[...INITIAL_SERVICES, ...INITIAL_SOLUTIONS, ...INITIAL_PRODUCTS].map(({ title }): Pair => [title, translateCatalogText(title, "en")]),
  ...industriesEs.map(({ id, name }): Pair => [name, industriesEn.find(industry => industry.id === id)?.name ?? name]),
];

export function suggestedValues(params: URLSearchParams, language: Language) {
  const en = language === "en";
  for (const key of ["service", "solution", "product", "industry"]) {
    const raw = params.get(key)?.trim();
    if (!raw) continue;
    const topic = topics.find(pair => pair.some(value => value.toLowerCase() === raw.toLowerCase()));
    const name = topic ? localize(topic, language) : raw;
    const descriptions: Record<string, string> = en ? {
      service: `I’m interested in this service: ${name}.`,
      solution: `I’d like to discuss implementing this solution: ${name}.`,
      product: params.get("action") === "demo" ? `I’d like a demo of ${name}.` : `I’d like a quote for ${name}.`,
      industry: `We need software for our industry: ${name}.`,
    } : {
      service: `Me interesa contratar este servicio: ${name}.`,
      solution: `Me interesa implementar esta solución: ${name}.`,
      product: params.get("action") === "demo" ? `Deseo una demostración de ${name}.` : `Deseo una cotización de ${name}.`,
      industry: `Necesitamos software para nuestro sector: ${name}.`,
    };
    return { solutionType: key === "industry" ? "" : name, industry: key === "industry" ? name : "", projectDescription: descriptions[key] };
  }
  const meeting = en ? "I’d like to schedule a meeting to discuss a software project." : "Quisiera agendar una reunión para conversar sobre un proyecto de software.";
  return { solutionType: "", industry: "", projectDescription: params.get("type") === "meeting" ? meeting : "" };
}
