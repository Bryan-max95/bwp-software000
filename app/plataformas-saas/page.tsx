import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Desarrollo de Plataformas SaaS | BWP Software", "SaaS platforms | BWP Software",
    "Sistemas SaaS multiempresa y multicliente con planes, suscripciones, permisos, facturación y administración centralizada.",
    "Design and operate multi-tenant software platforms with centralized administration.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.saas}/>}
