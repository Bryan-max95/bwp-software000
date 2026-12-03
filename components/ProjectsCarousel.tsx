"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import { CaseArtwork } from "@/components/CaseArtwork";
import { useClientCases } from "@/hooks/use-client-cases";
import { useLanguage } from "@/components/LanguageProvider";

export default function ProjectsCarousel() {
  const { language } = useLanguage();
  const en = language === "en";
  const projects = useClientCases();
  const [viewport, api] = useEmblaCarousel({ align: "start", slidesToScroll: "auto" });
  const [available, setAvailable] = useState({ prev: false, next: false });
  useEffect(() => {
    if (!api) return;
    const update = () => setAvailable({ prev: api.canScrollPrev(), next: api.canScrollNext() });
    update();
    api.on("select", update).on("reInit", update);
    return () => { api.off("select", update).off("reInit", update); };
  }, [api]);

  if (!projects.length) return null;
  const buttonStyle = "rounded border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-800 transition hover:border-slate-600 disabled:opacity-40";
  return (
    <div className="text-left" id="projects-carousel-root" role="region" aria-label={en ? "Project portfolio" : "Portafolio de proyectos"}>
      <div className="overflow-hidden" ref={viewport}>
        <div className="-ml-5 flex touch-pan-y">
          {projects.map(project => (
            <div className="min-w-0 flex-[0_0_100%] pl-5 md:flex-[0_0_50%]" key={project.id}>
              <Link href={`/casos-de-exito#${project.id}`} className="group flex h-full flex-col overflow-hidden rounded-lg border border-slate-200 bg-white focus-visible:outline-offset-[-3px]">
                <CaseArtwork project={project} compact />
                <div className="flex flex-1 flex-col p-5 sm:p-7">
                  <span className="text-sm font-medium text-red-800">{project.industry}</span>
                  <h3 className="mt-1 text-2xl font-semibold tracking-tight text-slate-950">{project.companyName}</h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-600">{project.projectTitle}</p>
                  <span className="mt-auto pt-5 text-sm font-semibold text-slate-900 underline decoration-slate-400 underline-offset-4 group-hover:decoration-red-700">
                    {en ? "View project" : "Ver proyecto"}<span className="sr-only"> · {project.companyName}</span>
                  </span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
      {(available.prev || available.next) && (
        <div className="mt-4 flex justify-end gap-2">
          <button type="button" className={buttonStyle} onClick={() => api?.scrollPrev()} disabled={!available.prev}>{en ? "Previous" : "Anterior"}</button>
          <button type="button" className={buttonStyle} onClick={() => api?.scrollNext()} disabled={!available.next}>{en ? "Next" : "Siguiente"}</button>
        </div>
      )}
    </div>
  );
}
