import React from "react";
import { motion } from "framer-motion";
import LogoPaths, { LOGO_VIEWBOX } from "../brand/LogoPaths.jsx";
import { EASE_REVEAL } from "../../lib/visualConstants.js";

const NAV_ITEMS = [
  { section: "home", label: "INICIO" },
  { section: "about", label: "VIVO" },
  { section: "portfolio", label: "PORTFOLIO" },
  { section: "contact", label: "CONTACTO" },
];

// Barra superior fija. Aparece cuando termina la intro.
export default function Nav({ onNav, activePage, onLogoClick, navReady }) {
  return (
    <motion.nav
      initial={false}
      // -46px: alto de la barra (2.75rem) + borde, para esconderla por completo.
      animate={{ y: navReady ? [-46, -46, 0] : -46, opacity: navReady ? [0, 0, 1] : 0 }}
      transition={{ duration: 1.7, times: [0, 0.72, 1], ease: EASE_REVEAL }}
      className="fixed left-0 top-0 z-[80] flex h-11 w-full items-center border-b border-white/10 bg-white/5 px-4 text-[0.625rem] uppercase tracking-[0.32em] text-zinc-300 shadow-[0_8px_32px_rgba(0,0,0,0.25)] backdrop-blur-xl md:px-10"
    >
      <button type="button" onClick={onLogoClick} className="mr-3 flex w-10 shrink-0 cursor-pointer items-center transition hover:opacity-75 md:mr-20 md:w-16" aria-label="Volver al inicio VIVO">
        <svg viewBox={LOGO_VIEWBOX} className="h-5 w-auto text-white" aria-hidden="true">
          <LogoPaths />
        </svg>
      </button>
      <div className="flex w-full justify-around gap-2 font-light md:justify-center md:gap-24">
        {NAV_ITEMS.map(({ section, label }) => {
          // Contacto es un ancla dentro del inicio, nunca queda marcado como activo.
          const isActive = section !== "contact" && activePage === section;
          return (
            <button
              key={section}
              type="button"
              onClick={() => onNav?.(section)}
              className={`origin-center cursor-pointer text-center font-light uppercase tracking-[0.16em] transition hover:text-white ${isActive ? "text-white underline underline-offset-[0.5625rem]" : ""}`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </motion.nav>
  );
}
