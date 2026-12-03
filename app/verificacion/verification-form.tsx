"use client";

import { useRef, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";
import { useLanguage } from "@/components/LanguageProvider";

export default function VerificationForm({token, destination, state}: {token:string;destination:string;state?:string}) {
  const router = useRouter();
  const {language,setLanguage} = useLanguage();
  const en = language === "en";
  const [status,setStatus] = useState(state ? "previous-" + state : "");
  const [audio,setAudio] = useState(false);
  const busy = useRef(false);
  const t = (es:string, english:string) => en?english:es;
  const verified = status === "verified";
  const stale = status === "incorrect" || status === "expired";
  const media = `reto=${encodeURIComponent(token)}&lang=${language}`;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy.current) return;
    const form = new FormData(event.currentTarget);
    busy.current = true;
    setStatus("sending");
    try {
      const response = await fetch("/api/verificacion", {method:"POST",headers:{Accept:"application/json"},body:form});
      const result = await response.json();
      setStatus(result.state ?? "unavailable");
      if (result.state === "verified") {
        window.setTimeout(() => window.location.replace(destination + (destination.includes("#") ? "" : window.location.hash)), 900);
      }
    } catch { setStatus("unavailable"); }
    finally { busy.current = false; }
  }
  return <section className="visitor-entry"><div className="visitor-panel">
    <div className="visitor-heading"><Logo iconSize={37}/><div className="language-switch" role="group" aria-label={t("Idioma","Language")}>{(["es","en"] as const).map(lang => <button type="button" key={lang} aria-pressed={language===lang} lang={lang} onClick={() => setLanguage(lang)}>{lang.toUpperCase()}</button>)}</div></div>
    <h1>{t("Verificación de acceso","Access verification")}</h1>
    {verified ? <div role="status"><p>{t("Verificado. No eres un robot.","Verified. You’re not a robot.")}</p><a href={destination}>{t("Continuar al sitio","Continue to the website")}</a></div> : <>
      <p>{t("Escriba los cinco dígitos de la imagen o escuche el código en audio.","Enter the five digits in the image or listen to the audio code.")}</p>
      <form action="/api/verificacion" method="post" onSubmit={submit}>
        <input type="hidden" name="reto" value={token}/><input type="hidden" name="volver" value={destination}/>
        {/* Each image is unique, short-lived and private to this challenge. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="visitor-challenge" src={`/api/verificacion/imagen?${media}`} width="260" height="80" alt={t("Código visual. Puede usar la opción de audio.","Visual code. An audio option is available.")}/>
        <div className="visitor-options"><button type="button" onClick={() => setAudio(!audio)} aria-expanded={audio}>{audio?t("Ocultar audio","Hide audio"):t("Escuchar código","Listen to code")}</button><button type="button" onClick={() => router.refresh()}>{t("Cambiar código","Get another code")}</button></div>
        {audio && <audio controls autoPlay src={`/api/verificacion/audio?${media}`} aria-label={t("Código de verificación","Verification code")}/>}
        <noscript><audio controls src={`/api/verificacion/audio?${media}`}/></noscript>
        <label htmlFor="verification-code">{t("Código de verificación","Verification code")}</label>
        <input name="codigo" id="verification-code" inputMode="numeric" autoComplete="off" pattern="[0-9]{5}" maxLength={5} required aria-describedby="entry-status"/>
        <div id="entry-status" role="status" aria-live="polite">{status==="previous-expired" ? t("El código anterior venció. Ingrese el nuevo código.","Your previous code expired. Enter the new code.") : status==="previous-incorrect" ? t("El código anterior no coincide. Ingrese el nuevo código.","Your previous code did not match. Enter the new code.") : status==="expired"?t("El código venció o ya se utilizó. Solicite otro código.","This code expired or was already used. Get another code."):status==="incorrect"?t("El código no coincide. Solicite otro e inténtelo de nuevo.","The code did not match. Get another code and try again."):(status==="unavailable" || status==="previous-unavailable")?t("No pudimos completar la verificación. Inténtelo otra vez.","We couldn’t complete verification. Please try again."):""}</div>
        {stale ? <button type="button" className="visitor-submit" onClick={() => router.refresh()}>{t("Solicitar otro código","Get another code")}</button> : <button className="visitor-submit" disabled={status==="sending"}>{status==="sending"?t("Verificando…","Verifying…"):t("Verificar y entrar","Verify and enter")}</button>}
      </form>
      <p className="visitor-note">{t("Una cookie recordará esta verificación durante 30 días en este navegador.","A cookie will remember this verification for 30 days in this browser.")} <a href="/privacidad#cookies">{t("Acerca de las cookies","About cookies")}</a></p>
    </>}
  </div></section>;
}
