import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Consultoría y Transformación Digital | BWP Software", "Digital transformation consulting | BWP Software",
    "Diagnóstico de procesos, mapa tecnológico, estrategia de modernización y hoja de ruta empresarial.",
    "Align processes, systems and data with a prioritized technology roadmap.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.consulting}/>}
