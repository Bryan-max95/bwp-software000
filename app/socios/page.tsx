import type { Metadata } from "next";
import LeadershipPage from "@/components/LeadershipPage";
import { getLanguage } from "@/lib/server/language";

export async function generateMetadata(): Promise<Metadata> {
  const en = await getLanguage() === "en";
  return {
    title: en ? "Partners and Leadership | BWP Software" : "Socios y liderazgo | BWP Software",
    description: en ? "Meet Bryan Cárcamo and Carlos Álvarez, partners and CEOs of BWP Software." : "Conozca a Bryan Cárcamo y Carlos Álvarez, socios y CEO de BWP Software."
  };
}

export default function Page() {
  return <LeadershipPage />;
}
