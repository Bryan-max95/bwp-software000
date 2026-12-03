import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("DevOps y Operación Cloud | BWP Software", "DevOps and cloud operations | BWP Software",
    "Despliegues automatizados, contenedores, monitoreo, logs, ambientes, recuperación y continuidad para plataformas empresariales.",
    "Build and deployment automation, observability and recovery for business platforms.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.devops}/>}
