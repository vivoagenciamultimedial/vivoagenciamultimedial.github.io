import React, { useEffect, useRef } from "react";
import PortfolioVideo from "./PortfolioVideo.jsx";
import Project3DMedia from "./Project3DMedia.jsx";
import { THREE_D_CATEGORY } from "../../data/portfolio.js";

const sectionTitle = "text-2xl font-light uppercase tracking-[0.12em]";
const mutedLink = "text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-white";

function ProjectMedia({ project, isThreeD }) {
  if (isThreeD) return <Project3DMedia key={project.id} project={project} />;
  if (project.mediaType === "video") return <PortfolioVideo key={project.mediaSrc} src={project.mediaSrc} title={project.title} />;
  if (project.mediaType === "pdf") return <iframe title={project.title} src={project.mediaSrc} className="h-[70vh] w-full rounded-xl bg-white" />;
  return null;
}

// Vista de detalle de un proyecto (sitio web, video, PDF o modelo 3D).
export default function ProjectCaseView({ project, previous, next, onBack, onNavigate }) {
  const isThreeD = project.mediaType === "gif";
  const backButton = useRef(null);

  useEffect(() => {
    if (isThreeD) {
      backButton.current?.scrollIntoView({ block: "start" });
      backButton.current?.focus({ preventScroll: true });
    }
  }, [isThreeD, project.id]);

  return (
    <article className="mx-auto max-w-[86.25rem] text-white">
      <button ref={backButton} type="button" onClick={onBack} className="mb-10 scroll-mt-24 text-xs uppercase tracking-[0.18em] text-zinc-400 transition hover:text-white">← Volver al portfolio</button>

      <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div className="min-h-[22.5rem] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_70%_30%,rgba(255,106,0,.95),transparent_28%),linear-gradient(135deg,#111827,#030303_72%)] p-8 md:min-h-[32.5rem] md:p-14">
          <div className="flex h-full flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.22em] text-white/65">{project.eyebrow}</span>
            <div>
              <p className="mb-4 text-sm uppercase tracking-[0.2em] text-white/60">{isThreeD ? "Vista 360°" : project.mediaType === "pdf" ? "Manual y piezas del proyecto" : project.mediaType === "video" ? "Piezas en movimiento" : "Vista del sitio publicado"}</p>
              <h1 className="max-w-3xl text-[clamp(2.625rem,6vw,5.75rem)] font-light leading-[.92]">{project.title}</h1>
            </div>
          </div>
        </div>
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#ff6a00]">{isThreeD ? THREE_D_CATEGORY : project.mediaType === "pdf" ? "Diseño gráfico" : project.mediaType === "video" ? "Motion Graphic" : "Website"}</p>
          {project.description && <p className="text-xl leading-relaxed text-zinc-200">{project.description}</p>}
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="vivo-button vivo-button-orange mt-8 inline-flex">Visitar sitio ↗</a>}
        </div>
      </div>

      {(project.context || project.decisions) && (
        <div className="mt-20 grid gap-12 md:grid-cols-2">
          {project.context && <section><h2 className={`mb-4 ${sectionTitle}`}>Contexto</h2><p className="leading-relaxed text-zinc-300">{project.context}</p></section>}
          {project.decisions && <section><h2 className={`mb-4 ${sectionTitle}`}>Decisiones de diseño</h2><p className="leading-relaxed text-zinc-300">{project.decisions}</p></section>}
        </div>
      )}

      {project.mediaSrc && (
        <section className="mt-20">
          <h2 className={`mb-8 ${sectionTitle}`}>Material del proyecto</h2>
          <ProjectMedia project={project} isThreeD={isThreeD} />
        </section>
      )}

      {project.videos?.filter((video) => project.mediaType !== "video" || video.src !== project.mediaSrc).map((video) => (
        <section key={video.src} className="mt-12">
          <h3 className="mb-5 text-xl font-light">{video.title}</h3>
          <PortfolioVideo src={video.src} title={video.title} />
        </section>
      ))}

      {project.participation && (
        <section className="mt-20 border-t border-white/15 pt-8">
          <h2 className={`mb-4 ${sectionTitle}`}>Mi participación</h2>
          <p className="text-zinc-300">{project.participation}</p>
        </section>
      )}

      <div className="mt-20 flex flex-wrap justify-between gap-5 border-t border-white/15 pt-8">
        <button type="button" onClick={() => onNavigate(previous)} className={mutedLink}>← {previous.title}</button>
        <button type="button" onClick={() => onNavigate(next)} className={mutedLink}>{next.title} →</button>
      </div>
    </article>
  );
}
