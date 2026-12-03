import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Modernización de Sistemas Legacy | BWP Software", "Legacy system modernization | BWP Software",
    "Migración y modernización de aplicaciones antiguas, hojas de cálculo, bases heredadas y tecnologías difíciles de mantener.",
    "Plan phased modernization and data migration for established business systems.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.legacy}/>}
