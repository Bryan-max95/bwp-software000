import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Data Engineering y Business Intelligence | BWP Software", "Data engineering and business intelligence | BWP Software",
    "Data warehouses, ETL, consolidación de información, tableros ejecutivos, KPIs y reportería empresarial.",
    "Data pipelines, governance, dashboards and business reporting.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.data}/>}
