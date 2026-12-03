import React from "react";
import { manifestoVideo } from "../data/site.js";

export default function AboutPage() {
  return (
    // 2.75rem = alto de la barra de navegación.
    <div className="grid min-h-[calc(100vh-2.75rem)] grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col justify-center bg-black px-8 py-16 md:px-10 lg:px-16">
        <div className="max-w-[32.5rem]">
          <h1 className="text-[clamp(2.25rem,3.4vw,3.375rem)] font-light uppercase leading-[1.06] tracking-[0.04em] text-white">
            Sobre nosotros
          </h1>
          <p className="mt-2 text-[0.6875rem] uppercase tracking-[0.24em] text-white">¿Qué hacemos?</p>

          <p className="mt-12 max-w-[26.875rem] text-base leading-[1.45] text-white">
            Creamos contenido que vibra.<br />
            Historias que se mueven.<br />
            Ideas que se convierten en imagen, sonido y acción.
          </p>
        </div>
      </div>

      <div className="group relative min-h-[26.25rem] overflow-hidden bg-zinc-950 text-white md:min-h-0">
        <video src={manifestoVideo} controls preload="metadata" playsInline className="h-full min-h-[26.25rem] w-full object-cover" aria-label="Manifiesto de VIVO" />
      </div>
    </div>
  );
}
