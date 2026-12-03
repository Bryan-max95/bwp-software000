export type Language = "es" | "en";
export const languageCookie = "bwp-language";

export function preferredLanguage(saved: string | undefined, accept: string | null): Language {
  if (saved === "en" || saved === "es") return saved;
  const preferences = (accept ?? "").split(",").map((part) => {
    const [tag, weight] = part.trim().toLowerCase().split(/\s*;\s*q=/);
    return { language: tag.split("-")[0], weight: weight === undefined ? 1 : Number(weight) };
  });
  const match = preferences
    .filter(({ language, weight }) => (language === "es" || language === "en") && weight > 0)
    .sort((a, b) => b.weight - a.weight)[0];
  return match?.language === "en" ? "en" : "es";
}
