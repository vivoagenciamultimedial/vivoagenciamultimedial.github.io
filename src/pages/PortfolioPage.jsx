import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import PortfolioCard from "../components/portfolio/PortfolioCard.jsx";
import ProjectCaseView from "../components/portfolio/ProjectCaseView.jsx";
import {
  ALL_CATEGORY,
  THREE_D_CATEGORY,
  categories,
  graphicProjects,
  projectsByCategory,
  threeDProjectIds,
  threeDProjects,
  videoProjects,
  websiteProjects,
} from "../data/portfolio.js";

const CARDS_PER_PAGE = 5;
const arrowButton = "absolute z-10 cursor-pointer text-7xl font-thin leading-none text-white transition hover:scale-110 hover:text-zinc-200";

// Devuelve cómo se presenta un proyecto y sus datos.
function resolveProject(id) {
  if (threeDProjects[id]) return { kind: "threeD", project: threeDProjects[id] };
  if (videoProjects[id]) return { kind: "video", project: videoProjects[id] };
  if (graphicProjects[id]) return { kind: "pdf", project: graphicProjects[id] };
  if (websiteProjects[id]) return { kind: "website", project: websiteProjects[id] };
  return { kind: null, project: { title: id } };
}

const wrapIndex = (index, length) => (index + length) % length;

export default function PortfolioPage() {
  const reduceMotion = useReducedMotion();
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY);
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeWebsiteCase, setActiveWebsiteCase] = useState(null);
  const [activeProjectCase, setActiveProjectCase] = useState(null);

  const genericCase = (id, media = {}) => ({
    id,
    title: id.replace(/^(graphic|gd|art|3d|motion)-/, "").replace(/-/g, " "),
    eyebrow: activeCategory === ALL_CATEGORY ? "Proyecto VIVO" : activeCategory,
    ...media,
  });

  const getThreeDCase = (id) => genericCase(id, { ...threeDProjects[id], eyebrow: THREE_D_CATEGORY, mediaType: "gif" });

  const openProject = (id) => {
    const { kind, project } = resolveProject(id);
    if (kind === "video") setActiveProjectCase(genericCase(id, { ...project, mediaType: "video", mediaSrc: project.src }));
    if (kind === "pdf") setActiveProjectCase(genericCase(id, { ...project, mediaType: "pdf", mediaSrc: project.src }));
    if (kind === "website") setActiveWebsiteCase(project);
    if (kind === "threeD") setActiveProjectCase(getThreeDCase(id));
  };

  const activeProjects = activeCategory === ALL_CATEGORY
    ? Object.values(projectsByCategory).flat()
    : projectsByCategory[activeCategory] ?? [];

  const pages = [];
  for (let i = 0; i < activeProjects.length; i += CARDS_PER_PAGE) {
    pages.push(activeProjects.slice(i, i + CARDS_PER_PAGE));
  }
  const hasMultiplePages = pages.length > 1;

  const selectCategory = (category) => {
    setActiveCategory(category);
    setActiveSlide(0);
    setHoveredProject(null);
  };

  const goToSlide = (direction) => {
    if (!hasMultiplePages) return;
    setActiveSlide((current) => wrapIndex(current + (direction === "next" ? 1 : -1), pages.length));
  };

  // --- Vista de detalle: sitio web ---
  if (activeWebsiteCase) {
    const websiteKeys = Object.keys(websiteProjects);
    const index = websiteKeys.indexOf(activeWebsiteCase.id);
    return (
      <ProjectCaseView
        project={activeWebsiteCase}
        previous={websiteProjects[websiteKeys[wrapIndex(index - 1, websiteKeys.length)]]}
        next={websiteProjects[websiteKeys[wrapIndex(index + 1, websiteKeys.length)]]}
        onBack={() => setActiveWebsiteCase(null)}
        onNavigate={setActiveWebsiteCase}
      />
    );
  }

  // --- Vista de detalle: 3D (navega entre los 5 modelos) ---
  if (activeProjectCase?.mediaType === "gif") {
    const index = threeDProjectIds.indexOf(activeProjectCase.id);
    const count = threeDProjectIds.length;
    return (
      <ProjectCaseView
        project={activeProjectCase}
        previous={getThreeDCase(threeDProjectIds[wrapIndex(index - 1, count)])}
        next={getThreeDCase(threeDProjectIds[wrapIndex(index + 1, count)])}
        onBack={() => {
          const id = activeProjectCase.id;
          setActiveProjectCase(null);
          // Devuelve el foco a la tarjeta de la que se vino.
          requestAnimationFrame(() => document.querySelector(`[data-portfolio-project="${id}"]`)?.focus({ preventScroll: true }));
        }}
        onNavigate={setActiveProjectCase}
      />
    );
  }

  // --- Vista de detalle: video o PDF ---
  if (activeProjectCase) {
    const caseIds = activeProjects.filter((id) => ["video", "pdf"].includes(resolveProject(id).kind));
    const index = caseIds.indexOf(activeProjectCase.id);
    const adjacent = (offset) => {
      const id = caseIds[wrapIndex(index + offset, caseIds.length)];
      const { kind, project } = resolveProject(id);
      return genericCase(id, { ...project, mediaType: kind, mediaSrc: project.src });
    };
    return <ProjectCaseView project={activeProjectCase} previous={adjacent(-1)} next={adjacent(1)} onBack={() => setActiveProjectCase(null)} onNavigate={setActiveProjectCase} />;
  }

  // --- Grilla / carrusel ---
  return (
    <div className="mx-auto max-w-[96.25rem]">
      <h2 className="text-[clamp(2.75rem,4.8vw,4.5rem)] font-light uppercase tracking-[0.08em] text-white">Portfolio</h2>

      <div className="mx-auto mt-10 flex max-w-[73.75rem] flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-zinc-400/70 pb-2 text-[0.8125rem] uppercase tracking-[0.08em] text-zinc-500">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => selectCategory(category)}
            className={`cursor-pointer transition hover:text-[#ff6a00] ${activeCategory === category ? "text-[#ff6a00]" : ""}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="relative mt-16 flex items-center justify-center">
        {hasMultiplePages && (
          <button type="button" aria-label="Anterior" onClick={() => goToSlide("prev")} className={`${arrowButton} -left-2 md:-left-8`}>
            ‹
          </button>
        )}

        <div className="-my-5 w-[92vw] max-w-[93.75rem] overflow-hidden py-5">
          <motion.div
            key={activeCategory}
            className="flex"
            initial={false}
            animate={{ x: `-${activeSlide * 100}%` }}
            transition={{ type: "spring", stiffness: 90, damping: 22 }}
          >
            {pages.map((page, pageIndex) => {
              const hasThreeD = page.some((id) => threeDProjects[id]);
              // Por debajo de lg las tarjetas pasan a varias filas para no recortarse.
              const pageLayout = hasThreeD
                ? "flex-wrap self-start px-6 lg:px-[5vw]"
                : "flex-wrap px-4 lg:flex-nowrap lg:px-[clamp(6rem,8vw,9.375rem)]";
              const animateEntry = !reduceMotion && pageIndex === 0;
              return (
                <div
                  key={pageIndex}
                  className={`flex w-full min-w-full flex-none justify-center gap-5 ${pageLayout}`}
                  inert={pageIndex !== activeSlide}
                  style={{ contain: "layout paint style" }}
                >
                  {page.map((id, cardIndex) => {
                    const { kind, project } = resolveProject(id);
                    return (
                      <PortfolioCard
                        key={id}
                        id={id}
                        kind={kind}
                        project={project}
                        isHovered={hoveredProject === id}
                        isOnActivePage={pageIndex === activeSlide}
                        animateEntry={animateEntry}
                        entryDelay={animateEntry ? cardIndex * 0.045 : 0}
                        reduceMotion={reduceMotion}
                        onHover={setHoveredProject}
                        onOpen={() => openProject(id)}
                      />
                    );
                  })}
                </div>
              );
            })}
          </motion.div>
        </div>

        {hasMultiplePages && (
          <button type="button" aria-label="Siguiente" onClick={() => goToSlide("next")} className={`${arrowButton} -right-2 md:-right-8`}>
            ›
          </button>
        )}
      </div>

      <div className="mt-16 flex justify-center gap-3">
        {pages.map((_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Página ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={`${activeSlide === index ? "h-4 w-4 bg-white" : "h-3 w-3 border border-white"} cursor-pointer rounded-full transition hover:scale-110`}
          />
        ))}
      </div>
    </div>
  );
}
