import React from "react";
import { motion } from "framer-motion";

// Anchos de tarjeta (normal / hover). Las de 3D son más angostas para que entren las 5 portadas.
const WIDTH = {
  threeD: { base: "clamp(6.75rem,11.5vw,12.5rem)", hover: "clamp(6.75rem,18vw,21.875rem)", initial: "clamp(6.75rem,11.5vw,12.5rem)" },
  default: { base: "clamp(8.4375rem,11.5vw,12.5rem)", hover: "clamp(16.25rem,19vw,21.875rem)", initial: "clamp(8.4375rem,11.5vw,12.5rem)" },
};

const textCover = "flex h-full w-full flex-col justify-between p-5 text-left text-white";

// Tarjeta del carrusel. `kind` indica cómo se presenta: video, pdf, website o threeD.
export default function PortfolioCard({ id, kind, project, isHovered, isOnActivePage, animateEntry, entryDelay, reduceMotion, onHover, onOpen }) {
  const width = kind === "threeD" ? WIDTH.threeD : WIDTH.default;
  const imageLoading = isOnActivePage ? "eager" : "lazy";
  const ariaLabel = {
    video: `Reproducir ${project.title}`,
    pdf: `Abrir ${project.title}`,
    website: `Abrir caso ${project.title}`,
    threeD: `Abrir proyecto ${project.title}`,
  }[kind];

  return (
    <motion.button
      data-portfolio-project={id}
      type="button"
      onMouseEnter={() => onHover(id)}
      onMouseLeave={() => onHover(null)}
      onClick={onOpen}
      initial={animateEntry ? { opacity: 0, y: 16, width: width.initial } : false}
      animate={{ opacity: 1, y: 0, width: isHovered ? width.hover : width.base }}
      transition={{
        width: { type: "spring", stiffness: 180, damping: 24 },
        opacity: { duration: reduceMotion ? 0 : 0.24, delay: entryDelay },
        y: { duration: reduceMotion ? 0 : 0.24, delay: entryDelay, ease: "easeOut" },
      }}
      className="group relative h-[clamp(11.5625rem,15.8vw,17.8125rem)] flex-none cursor-pointer overflow-hidden rounded-lg bg-gradient-to-br from-[#ff3b00] via-[#ff6a00] to-[#ff8c1a] transition-colors hover:brightness-110"
      aria-label={ariaLabel}
    >
      {kind === "threeD" && (
        <img src={project.thumbnail} alt="" loading={imageLoading} decoding="async" className="h-full w-full bg-white object-contain" />
      )}
      {(kind === "video" || kind === "website") && project.thumbnail && (
        <img src={project.thumbnail} alt="" loading={imageLoading} decoding="async" width="700" height="570" className="h-full w-full bg-white object-cover" />
      )}
      {kind === "video" && !project.thumbnail && (
        <div className={`${textCover} bg-[radial-gradient(circle_at_72%_24%,rgba(255,106,0,.95),transparent_30%),linear-gradient(135deg,#111827,#050505_70%)]`}>
          <span className="text-[0.625rem] uppercase tracking-[0.18em] text-white/60">Motion graphic</span>
          <span className="max-w-[90%] text-xl font-light leading-tight">{project.title}</span>
        </div>
      )}
      {kind === "pdf" && (
        <img src={project.thumbnail} alt="" loading={imageLoading} decoding="async" width="700" height="570" className="h-full w-full bg-white object-cover" />
      )}
      {kind === "website" && !project.thumbnail && (
        <div className={`${textCover} bg-[radial-gradient(circle_at_70%_20%,rgba(255,106,0,.9),transparent_34%),linear-gradient(135deg,#10131d,#050505_70%)]`}>
          <span className="text-[0.625rem] uppercase tracking-[0.18em] text-white/65">Website case</span>
          <span className="max-w-[90%] text-xl font-light leading-tight">{project.title}</span>
        </div>
      )}
      <span className={`pointer-events-none absolute inset-x-0 bottom-0 px-3 py-2 text-left text-[0.625rem] uppercase tracking-[0.12em] transition ${kind === "threeD" ? "bg-white/90 text-zinc-900 opacity-100" : "bg-black/65 text-white opacity-0 group-hover:opacity-100"}`}>
        {project.title}
      </span>
    </motion.button>
  );
}
