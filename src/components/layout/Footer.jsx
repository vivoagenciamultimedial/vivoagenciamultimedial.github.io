import React from "react";
import LogoPaths, { LOGO_VIEWBOX } from "../brand/LogoPaths.jsx";
import SocialIcon from "./SocialIcon.jsx";
import { contact, socialLinks } from "../../data/site.js";

export default function Footer({ onNav, onLogoClick }) {
  const footerNav = [
    { label: "Inicio", action: () => onNav?.("home"), items: ["VIVO"] },
    { label: "VIVO", action: () => onNav?.("about"), items: ["Conocenos"] },
    { label: "Portfolio", action: () => onNav?.("portfolio"), items: ["Graphic desing and campaigns", "Producción 3D", "Web", "Motion graphics"] },
    { label: "Contacto", action: () => onNav?.("contact"), items: [contact.phone, contact.email] },
  ];

  return (
    <footer className="relative z-50 border-t border-white bg-black px-8 py-10 text-center text-zinc-400">
      <h3 className="text-sm font-bold uppercase tracking-wide text-white">¡Seguinos en nuestras redes!</h3>

      <div className="mx-auto mt-5 flex w-fit gap-4">
        {socialLinks.map((social) => (
          <a
            key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-sky-300/70 bg-sky-400 text-white transition hover:scale-110 hover:brightness-125"
          >
            <SocialIcon type={social.icon} />
          </a>
        ))}
      </div>

      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-8 border-y border-zinc-700 py-8 text-left text-xs sm:grid-cols-5">
        <button type="button" onClick={onLogoClick} className="flex cursor-pointer items-start text-white transition hover:opacity-75" aria-label="Volver al inicio VIVO">
          <svg viewBox={LOGO_VIEWBOX} className="h-8 w-auto text-white" aria-hidden="true">
            <LogoPaths />
          </svg>
        </button>

        {footerNav.map((col) => (
          <div key={col.label}>
            <button type="button" onClick={col.action} className="cursor-pointer font-bold text-white transition hover:text-sky-300">
              {col.label}
            </button>
            <div className="mt-3 space-y-2 text-zinc-400">
              {col.items.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={item.includes("@") ? () => { window.location.href = `mailto:${item}`; } : col.action}
                  className="block cursor-pointer text-left transition hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[0.625rem]">© 2026 VIVO | Derechos Reservados</p>
    </footer>
  );
}
