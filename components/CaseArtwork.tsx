import Image from "next/image";
import type { BWPClientCase } from "@/lib/data";

export function CaseArtwork({ project, compact = false }: { project: BWPClientCase; compact?: boolean }) {
  const isPlatform = project.caseType === "PRIVATE_PLATFORM";
  const src = isPlatform ? project.coverImage || project.logoDataUrl : project.logoDataUrl || project.coverImage;
  return (
    <div className={`relative flex items-center justify-center overflow-hidden border-b border-slate-200 bg-white ${compact ? "h-44 sm:h-48" : "h-52 sm:h-60"}`}>
      {src ? (
        <Image
          src={src}
          alt=""
          fill
          unoptimized={src.startsWith("data:") || /^https?:/.test(src)}
          sizes="(min-width: 1200px) 600px, (min-width: 768px) 50vw, 100vw"
          className={isPlatform ? "object-cover object-top" : "object-contain p-5 sm:p-7"}
        />
      ) : (
        <span className={`grid h-20 w-20 place-content-center rounded-md font-bold text-white ${project.logoBgColor || "bg-slate-900"}`}>{project.logoLetter}</span>
      )}
    </div>
  );
}
