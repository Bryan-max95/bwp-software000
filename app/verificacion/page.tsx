import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { hasVisitorProof, newChallenge, localDestination, visitorCookie } from "@/lib/visitor-proof";
import { pageMetadata } from "@/lib/server/language";
import VerificationForm from "./verification-form";

export const dynamic = "force-dynamic";
export async function generateMetadata() {
  return { ...await pageMetadata("Verificación de acceso | BWP Software", "Access verification | BWP Software", "Verifique su acceso a BWP Software.", "Verify your access to BWP Software."), robots: {index:false, follow:false} };
}
export default async function VerificationPage({searchParams}: {searchParams:Promise<{volver?:string;estado?:string}>}) {
  const params = await searchParams;
  const destination = localDestination(params.volver);
  if (await hasVisitorProof((await cookies()).get(visitorCookie)?.value)) redirect(destination);
  const token = await newChallenge();
  return <VerificationForm key={token} token={token} destination={destination} state={params.estado}/>;
}
