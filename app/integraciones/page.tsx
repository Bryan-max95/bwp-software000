
import React from "react";
import Link from "next/link";
import { 
  GitBranch, 
  ArrowRight, 
  Database as DbIcon, 
  Layers, 
  CheckCircle, 
  RefreshCw, 
  Cpu, 
  Monitor, 
  Smartphone, 
  Terminal,
  ShieldAlert
} from "lucide-react";
import { getLanguage, pageMetadata } from "@/lib/server/language";

export function generateMetadata() {
  return pageMetadata("Integraciones empresariales | BWP Software",
    "Business integrations | BWP Software",
    "Integraciones de software con SAP Business One y plataformas empresariales.",
    "Connect SAP Business One and your existing platforms with custom integrations.");
}

export default async function IntegracionesPage() {
  const language = await getLanguage();
  const t = (es: string, en: string) => language === "en" ? en : es;

  const sapProcesses = [
    { title: t("Sincronización de clientes", "Customer synchronization"), desc: t("Altas, modificaciones e historiales consolidados bidireccionalmente.", "Keep new records, changes and customer histories consistent in both directions.") },
    { title: t("Sincronización de productos", "Product synchronization"), desc: t("Listas de precios, códigos de barra y descripciones actualizadas.", "Keep price lists, barcodes and descriptions up to date.") },
    { title: t("Existencias y almacenes", "Inventory and warehouses"), desc: t("Control estricto de stocks por bodega o sucursal en tiempo real.", "Track stock by warehouse or branch in real time.") },
    { title: t("Órdenes de venta", "Sales orders"), desc: t("Registro inmediato de compromisos comerciales originados en web o móvil.", "Record orders from web and mobile sales channels.") },
    { title: t("Facturas y Pagos", "Invoices and payments"), desc: t("Generación de documentos de cobro y conciliación directa en finanzas.", "Generate billing documents and reconcile payments with finance.") },
    { title: t("Proveedores y Compras", "Suppliers and purchasing"), desc: t("Trazabilidad de solicitudes y recepciones directas al inventario SAP.", "Trace purchasing requests and receipts into SAP inventory.") },
    { title: t("Reportes consolidados", "Consolidated reports"), desc: t("Extracción y consolidación de KPIs financieros e inventarios.", "Bring together financial and inventory indicators.") },
    { title: t("Estados de documentos", "Document status"), desc: t("Trazabilidad completa de órdenes, desde pre-factura hasta despacho.", "Track orders from draft invoice through dispatch.") },
  ];

  const otherIntegrations = [
    t("Sistemas de Punto de Venta (POS)", "Point-of-sale systems"),
    t("Plataformas Contables Externas", "External accounting platforms"),
    t("Sistemas Administrativos Legacy", "Legacy administrative systems"),
    t("Pasarelas de Pago (Stripe, BAC, etc.)", "Payment gateways such as Stripe and BAC"),
    t("Bancos y Servicios de Cobros Locales", "Banks and local collection services"),
    t("Sistemas de Facturación Gubernamental", "Government invoicing systems"),
    t("Plataformas de Almacenamiento (S3, Drive)", "Storage platforms such as S3 and Google Drive"),
    t("Servicios de Correo Masivo (SendGrid, Mailgun)", "Email services such as SendGrid and Mailgun"),
    t("Notificaciones por WhatsApp Automatizadas", "Automated WhatsApp notifications"),
    t("Servicios e APIs de Nube de Terceros", "Third-party cloud services and APIs"),
    t("Bases de Datos (SQL Server, PostgreSQL, MySQL)", "Databases including SQL Server, PostgreSQL and MySQL"),
    t("Equipos y Periféricos (Balanzas, Impresoras)", "Equipment and peripherals such as scales and printers")
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-12" id="integraciones-page-container">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-left max-w-3xl mb-12 space-y-3">
          <div className="inline-flex items-center space-x-2 bg-red-50 text-red-800 px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider">
            <span>{t("Interoperabilidad & Sincronización", "Interoperability and synchronization")}</span>
          </div>
          <h1 className="text-4xl font-extrabold text-slate-900 tracking-tight font-display">{t("Conectamos su operación con las plataformas que su empresa ya utiliza", "Connect your operations with the platforms you already use")} </h1>
          <p className="text-gray-600 text-base leading-relaxed">{t("No siempre es necesario reemplazar todo el software existente. BWP Software puede desarrollar integraciones para conectar sistemas aislados, automatizar el intercambio de información y eliminar por completo la duplicación de trabajo manual.", "BWP Software can connect existing systems, automate data exchanges and reduce duplicate manual entry.")} </p>
        </div>

        {/* VISUAL FLOW OF INTEGRATION (Sección 10 de los requerimientos) */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 lg:p-10 shadow-sm mb-16 text-center">
          <div className="max-w-xl mx-auto mb-8">
            <span className="text-[10px] font-mono tracking-widest text-red-700 uppercase font-bold">{t("ARQUITECTURA DE INTEGRACIÓN BWP", "BWP integration architecture")} </span>
            <h2 className="text-xl font-bold text-slate-900 mt-1 font-display">{t("Trazabilidad en Tiempo Real de Datos Corporativos", "How business data flows between systems")} </h2>
          </div>

          {/* Interactive/Animated Pipeline Graph */}
          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6 md:gap-4 max-w-4xl mx-auto py-8 bg-slate-50/50 rounded-xl border border-gray-100 px-6">
            
            {/* Left Node: Sistema Empresarial */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 w-full md:w-52 shadow-sm relative z-10 flex flex-col items-center">
              <div className="w-9 h-9 rounded-lg bg-slate-900 text-white flex items-center justify-center mb-2">
                <Monitor className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-900 font-display">{t("Sistema Empresarial", "Business system")}</span>
              <span className="text-[9px] font-mono text-gray-400 mt-1 uppercase">{t("Web, Escritorio o Móvil", "Web, desktop or mobile")}</span>
            </div>

            {/* Connecting Arrow/Line 1 */}
            <div className="hidden md:flex items-center flex-grow justify-center relative">
              <div className="w-full h-0.5 bg-dashed border-t-2 border-slate-300"></div>
              <div className="absolute w-2 h-2 bg-red-700 rounded-full animate-ping"></div>
              <ArrowRight className="w-4 h-4 text-slate-400 absolute right-1" />
            </div>

            {/* Center Node: Integrador BWP (The Engine) */}
            <div className="bg-gradient-to-br from-red-700 to-red-800 text-white rounded-xl p-4 w-full md:w-56 shadow-lg relative z-10 flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center mb-2 border border-white/20 animate-spin-slow">
                <RefreshCw className="w-5 h-5 text-white" />
              </div>
              <span className="text-xs font-bold font-display">{t("Integrador BWP", "BWP integration service")}</span>
              <span className="text-[9px] font-mono text-red-200 mt-1 uppercase tracking-wider">{t("Engine & Middleware", "Engine and middleware")}</span>
            </div>

            {/* Connecting Arrow/Line 2 */}
            <div className="hidden md:flex items-center flex-grow justify-center relative">
              <div className="w-full h-0.5 bg-dashed border-t-2 border-slate-300"></div>
              <div className="absolute w-2 h-2 bg-blue-700 rounded-full animate-ping"></div>
              <ArrowRight className="w-4 h-4 text-slate-400 absolute right-1" />
            </div>

            {/* Right Node: Destinos final (SAP, POS, Bancos) */}
            <div className="bg-white border border-gray-200 rounded-xl p-4 w-full md:w-52 shadow-sm relative z-10 flex flex-col items-center">
              <div className="w-9 h-9 rounded-lg bg-blue-900 text-white flex items-center justify-center mb-2">
                <DbIcon className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-blue-900 font-display">{t("Plataformas Externas", "External platforms")}</span>
              <span className="text-[9px] font-mono text-gray-400 mt-1 uppercase">{t("SAP B1, POS, Bancos", "SAP B1, POS and banks")}</span>
            </div>
            
          </div>
          <p className="text-[11px] text-gray-500 font-mono mt-4">{t("Flujo visual: El sistema de campo envía datos → El Integrador BWP procesa y valida → Sincronización final en bases externas sin pérdidas.", "Your application sends data to the integration service, which validates it and synchronizes it with the external system.")} </p>
        </div>

        {/* SAP Business One Integration Segment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch mb-16" id="sap-integration-segment">
          {/* SAP Card Description */}
          <div className="lg:col-span-5 bg-gradient-to-b from-blue-950 to-slate-900 text-white rounded-2xl p-6 lg:p-10 flex flex-col justify-between shadow-md">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-blue-900/50 border border-blue-800 text-blue-300 px-3 py-1 rounded text-xs font-semibold uppercase tracking-wider">
                <span>{t("Capacidad Técnica Avanzada", "Technical capabilities")}</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold font-display leading-tight">{t("Integración con SAP Business One", "SAP Business One integration")} </h2>
              <p className="text-sm text-slate-300 leading-relaxed">{t("Desarrollamos soluciones satélite que pueden intercambiar información con SAP Business One de acuerdo con la infraestructura, versión, permisos y mecanismos de integración disponibles en cada empresa (Service Layer, DI API, Integration Framework o vistas SQL).", "We connect applications with SAP Business One through interfaces available for your infrastructure, version and permissions, including Service Layer, DI API, Integration Framework and SQL views.")} </p>
            </div>

            {/* Important Disclaimer Rule */}
            <div className="mt-8 bg-blue-900/30 border border-blue-800/50 rounded-xl p-4 flex items-start space-x-3 text-xs text-blue-200">
              <ShieldAlert className="w-5 h-5 shrink-0 text-blue-400 mt-0.5" />
              <p className="leading-relaxed">
                <strong>{t("Nota Técnica:", "About this integration")}</strong> {t("BWP Software presenta esta solución como una demostración de su alta capacidad técnica y de ingeniería de datos para conectar sistemas propios a SAP, no indicando ninguna asociación oficial, membresía certificada o sociedad directa con SAP SE.", "BWP Software develops independent integrations for SAP Business One. SAP SE has not designated BWP Software as an official partner or certified member.")} </p>
            </div>
          </div>

          {/* SAP Processes List */}
          <div className="lg:col-span-7 bg-white border border-gray-150 rounded-2xl p-6 lg:p-10 shadow-sm">
            <h3 className="text-base font-bold text-slate-900 mb-6 font-display uppercase tracking-wider">{t("Procesos SAP que automatizamos frecuentemente:", "SAP processes we can automate")} </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sapProcesses.map((p, idx) => (
                <div key={idx} className="flex gap-3 items-start" id={`sap-p-${idx}`}>
                  <div className="w-5 h-5 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 font-display">{p.title}</h4>
                    <p className="text-[11px] text-gray-500 mt-0.5 leading-relaxed">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Other Integrations Segment */}
        <div className="bg-white border border-gray-150 rounded-2xl p-6 lg:p-10 shadow-sm text-left">
          <div className="mb-8">
            <h3 className="text-lg font-bold text-slate-900 font-display uppercase tracking-wider">{t("Otras Integraciones Disponibles", "Other integrations")} </h3>
            <p className="text-xs text-gray-500 mt-1">{t("Diseñamos arquitecturas de software modulares capaces de interactuar con hardware, APIs en la nube y servicios financieros.", "We design modular software that can connect hardware, cloud APIs and financial services.")} </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-xs text-slate-700">
            {otherIntegrations.map((item, idx) => (
              <div 
                key={idx} 
                className="bg-slate-50 border border-gray-100 p-3.5 rounded-lg font-semibold hover:border-red-600 hover:bg-white transition-all duration-200 flex items-center space-x-2"
                id={`other-int-${idx}`}
              >
                <span className="w-1.5 h-1.5 bg-red-700 rounded-full"></span>
                <span className="truncate">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Closing Consultation CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-red-800 to-red-950 text-white rounded-2xl p-8 text-center shadow-md">
          <div className="max-w-2xl mx-auto space-y-4">
            <h3 className="text-xl font-bold font-display">{t("¿Desea conectar un sistema heredado o su base de datos actual?", "Need to connect an existing system or database?")}</h3>
            <p className="text-xs text-red-100">{t("Evaluamos la API, los esquemas de bases de datos de su proveedor actual y diseñamos un conector para que sigan operando de manera integrada sin pérdidas de información.", "We review your provider’s API and data model to design a connector that keeps your systems in sync.")} </p>
            <div className="pt-2">
              <Link 
                href="/contacto" 
                className="inline-flex items-center justify-center px-5 py-2.5 bg-white text-red-900 font-bold text-xs rounded-lg hover:bg-red-50 transition-colors"
              >{t("Consultar Integración Especializada", "Discuss an integration")} </Link>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
