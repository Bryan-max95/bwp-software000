import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./shell.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { LanguageProvider } from "@/components/LanguageProvider";
import { getLanguage } from "@/lib/server/language";

const manrope = localFont({ src: "./fonts/manrope-latin.woff2", weight: "200 800", variable: "--bwp-sans", display: "swap" });
const sora = localFont({ src: "./fonts/sora-latin.woff2", weight: "100 800", variable: "--bwp-display", display: "swap" });

export async function generateMetadata(): Promise<Metadata> {
  const en = await getLanguage() === "en";
  const title = en ? "BWP Software | Custom Business Software" : "BWP Software | Software empresarial a la medida";
  const description = en
    ? "Custom web, desktop and mobile software for business operations. Explore BWP Software’s work in retail, hospitality and enterprise integrations."
    : "Software web, de escritorio y móvil para la operación de empresas. Conozca los proyectos de BWP Software en comercio, hotelería e integraciones empresariales.";
  return {
    metadataBase: new URL("https://bwpsoftware.com"), title, description,
    authors: [{ name: "BWP Software" }],
    openGraph: { title, description, siteName: "BWP Software", locale: en ? "en_US" : "es_HN", type: "website" },
    twitter: { card: "summary", title, description },
  };
}

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const language = await getLanguage();
  return <html lang={language} className={`${manrope.variable} ${sora.variable} scroll-smooth`}>
    <body className="bg-slate-50 text-slate-800 font-sans antialiased flex flex-col min-h-screen">
      <LanguageProvider initialLanguage={language}>
        <Header />
        <main id="site-content" className="flex-grow">{children}</main>
        <Footer />
      </LanguageProvider>
    </body>
  </html>;
}
