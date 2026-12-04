import { INITIAL_CLIENT_CASES, type BWPClientCase } from "./data";

type CaseCopy = Pick<BWPClientCase, "industry" | "projectTitle" | "description" | "result" | "challenge" | "solution" | "integrations" | "technologies" | "capabilities" | "commercialModel">;

const englishCopy: Record<string, CaseCopy> = {
  "pequenos-amores": {
    industry: "Retail · Baby clothing and accessories",
    projectTitle: "From product scan to invoice on a mobile device",
    description: "At Pequeños Amores, cashiers can scan items and issue invoices from the same mobile device. Managers use a separate portal to review sales and generate reports.",
    capabilities: ["Item scanning", "Mobile invoicing", "Sales reports", "Cashier and admin portals"],
    technologies: ["Java"],
    result: "Cashiers and managers work with the same sales records through portals designed for their respective roles."
  },
  "hotel-royal-plaza": {
    industry: "Hospitality and food service",
    projectTitle: "One system for the hotel and its café",
    description: "We built Hotel Royal Plaza’s complete room management system and integrated BAC payments into the hotel’s website. The system also supports café operations. Staff use a C# and Python desktop application and a React and TypeScript web application. Both use PostgreSQL.",
    capabilities: ["Hotel and café management", "Desktop application", "Web access"],
    technologies: ["C#", "Python", "React", "TypeScript", "PostgreSQL"],
    result: "The hotel and café share a management system that staff can access on the web and on the desktop."
  },
  "cli-1": {
    industry: "Storage and services",
    projectTitle: "Invoicing and digital payments for self-storage",
    description: "The platform connects Storeganise with billing, customer communications and digital payments.",
    challenge: "Connect bookings and customer records to Honduran invoicing workflows while avoiding duplicate data entry and supporting remote payments.",
    solution: "An integration layer reads operational data, prepares tax documents, emails invoices and tracks payment links and their status.",
    integrations: ["Storeganise", "BAC payments API", "Transactional email", "Invoicing"],
    capabilities: ["Customer synchronization", "Invoice generation and delivery", "Payment gateway and payment options", "Transaction tracking"],
    technologies: ["Next.js", "TypeScript", "REST API", "SQL"],
    result: "The team can turn storage activity into tax documents, notifications and payments it can reconcile in one workflow."
  },
  "cli-2": {
    industry: "Retail, printing and services",
    projectTitle: "BWP Retail POS for billing and store operations",
    description: "We configured BWP Retail POS to bring sales, invoicing, inventory, register closing and management reporting into one system.",
    challenge: "Coordinate products, sales and stock across multiple lines of business while serving customers at the counter.",
    solution: "A point-of-sale terminal connects the product catalog, stock levels, customer records, payment methods, invoices and operational reports.",
    capabilities: ["POS terminal", "Invoicing", "Inventory", "Register closing and reporting"],
    technologies: ["BWP Retail POS", "SQL", "Invoicing", "Audit trails"],
    result: "Managers can review cash activity, sales documents and stock levels in one place."
  },
  "cli-3": {
    industry: "Grocery and retail",
    projectTitle: "Sales reporting, register closing and inventory",
    description: "The platform tracks sales activity, manages cashier shifts, issues invoices and records stock movements.",
    challenge: "Give purchasing and management teams usable information from the checkout counter for stock control and planning.",
    solution: "An operations dashboard brings together sales, register closings, tax documents, stock levels, alerts and analysis.",
    capabilities: ["Sales analysis", "Register closing", "Invoicing", "Inventory control"],
    technologies: ["BWP Retail POS", "BI dashboard", "SQL", "Reporting"],
    result: "Managers can follow sales, cash and inventory in a single workspace."
  },
  "private-1": {
    industry: "Multi-company tax compliance",
    projectTitle: "Tax invoicing oversight by taxpayer and point of sale",
    description: "A private platform for tracking Honduran invoice authorization ranges (CAI), sequence numbers, documents and alerts across companies and POS terminals.",
    challenge: "Identify compliance risks before they interrupt invoicing and bring together data from multiple companies, registers and systems.",
    solution: "A central compliance dashboard provides prioritized alerts, document validation and records for each connected system.",
    capabilities: ["Tax alerts", "POS overview", "Invoice validation", "CAI history"],
    technologies: ["SaaS", "REST API", "Monitoring", "Multi-company"],
    commercialModel: "Private subscription platform",
    result: "Teams can monitor tax invoicing and trace its history from one place."
  },
  "private-2": {
    industry: "Distribution and dispatch",
    projectTitle: "Mobile sales, routing, deliveries and register closing",
    description: "A private system for water distributors that connects field sales with customer records, collections, deliveries and daily cash reconciliation.",
    challenge: "Track field operations, products delivered and money collected away from the office.",
    solution: "A field application connects with a dispatch and administration console to coordinate routes and consolidate daily results.",
    capabilities: ["Mobile sales", "Dispatch", "Collections", "Register closing"],
    technologies: ["Mobile application", "REST API", "Geolocation", "Cloud"],
    commercialModel: "Private subscription license",
    result: "Administrators can track field activity by salesperson and review daily deliveries."
  },
  "private-3": {
    industry: "Retail and point of sale",
    projectTitle: "A POS suite for sales, inventory, purchasing and finance",
    description: "A modular product for businesses that need fast invoicing, register controls, inventory, purchasing, finance, multi-location operations and audit trails.",
    challenge: "Keep checkout moving while preserving administrative controls, tax compliance and a record of transactions.",
    solution: "A sales terminal and management console share modules with role-based access.",
    capabilities: ["POS and invoicing", "Inventory and lots", "Purchasing and finance", "Audit trails"],
    technologies: ["Next.js", "TypeScript", "SQL", "REST API"],
    commercialModel: "SaaS and private deployment",
    result: "Cashiers and administrators can run and monitor multiple points of sale from the same platform."
  },
  "private-4": {
    industry: "Business management",
    projectTitle: "An accounting, finance and CRM suite by subscription",
    description: "A private business platform for customer and vendor records, invoicing, receivables, payables, banking, accounting, inventory, purchasing, projects and human resources.",
    challenge: "Give each department an authorized view of the same operations across the business.",
    solution: "A modular, multi-company architecture supports audit trails, permissions, reports and centralized administration.",
    capabilities: ["Accounting", "CRM", "Finance", "Multi-company operations"],
    technologies: ["Modular ERP", "CRM", "SQL", "Hybrid cloud"],
    commercialModel: "Enterprise suite by subscription",
    result: "Sales, accounting and operations teams share one platform with common access controls."
  }
};

// Match source text so CMS edits take precedence over bundled translations.
const translations = new Map<string, string>();
for (const project of INITIAL_CLIENT_CASES) {
  const copy = englishCopy[project.id];
  if (!copy) continue;
  for (const field of Object.keys(copy) as (keyof CaseCopy)[]) {
    const source = project[field];
    const target = copy[field];
    if (typeof source === "string" && typeof target === "string") {
      translations.set(source, target);
    } else if (Array.isArray(source) && Array.isArray(target)) {
      source.forEach((text, index) => translations.set(text, target[index] ?? text));
    }
  }
}

export function localizeCase(project: BWPClientCase, language: "es" | "en"): BWPClientCase {
  if (language === "es") return project;
  const translate = (text: string) => translations.get(text) ?? text;
  return {
    ...project,
    industry: translate(project.industry),
    projectTitle: translate(project.projectTitle),
    description: translate(project.description),
    result: translate(project.result),
    challenge: project.challenge && translate(project.challenge),
    solution: project.solution && translate(project.solution),
    commercialModel: project.commercialModel && translate(project.commercialModel),
    technologies: project.technologies.map(translate),
    capabilities: project.capabilities?.map(translate),
    integrations: project.integrations?.map(translate)
  };
}
