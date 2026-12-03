import { pageMetadata } from "@/lib/server/language";
import EnterpriseCapabilityPage from "@/components/EnterpriseCapabilityPage";
import { ENTERPRISE_CAPABILITIES } from "@/lib/enterpriseCapabilities";
export function generateMetadata() {
  return pageMetadata("Ingeniería de Alto Rendimiento | BWP Software", "High-performance engineering | BWP Software",
    "Sistemas con Rust, Go y C++ para concurrencia, procesamiento intensivo, baja latencia y grandes cargas.",
    "Design and measure software for intensive processing, concurrency and low latency.");
}
export default function Page(){return <EnterpriseCapabilityPage capability={ENTERPRISE_CAPABILITIES.performance}/>}
