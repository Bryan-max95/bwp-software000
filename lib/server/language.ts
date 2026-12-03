import { cache } from "react";
import { cookies, headers } from "next/headers";
import { languageCookie, preferredLanguage } from "../language";

export const getLanguage = cache(async () => {
  const [jar, request] = await Promise.all([cookies(), headers()]);
  return preferredLanguage(jar.get(languageCookie)?.value, request.get("accept-language"));
});

export async function pageMetadata(esTitle: string, enTitle: string, esDescription: string, enDescription: string) {
  const english = await getLanguage() === "en";
  return { title: english ? enTitle : esTitle, description: english ? enDescription : esDescription };
}
