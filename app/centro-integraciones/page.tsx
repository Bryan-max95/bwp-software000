import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Centro de Integraciones Empresariales | BWP Software", "Integration center | BWP Software",
    "Integraciones con SAP Business One, bancos, pagos, ERP, CRM, e-commerce, hotelería y servicios externos.",
    "Connect SAP Business One, ERP, CRM, financial services and external applications.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.integrations}/>}
