import React from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../lib/visualConstants.js";
import { graphicProjects, threeDProjects, videoProjects } from "../../data/portfolio.js";

const projects = [videoProjects["motion-hotwheels"], graphicProjects["graphic-minu"], threeDProjects["3d-trono"], graphicProjects["graphic-cams"]];
const thumbnail = (project) => <img src={project.thumbnail} alt={project.title} loading="lazy" decoding="async" className="h-full w-full object-contain" />;

// Cartas que se abren en abanico al entrar en pantalla (bloque "De sentirlo a hacerlo real").
const FAN = [
  { x: -18, y: 18, r: -16, delay: 0.12, z: 9 },
  { x: 18, y: 10, r: 11, delay: 0.28, z: 8 },
  { x: -8, y: -14, r: -7, delay: 0.44, z: 7 },
];

export default function StackedCards({ scrollRef }) {
  const viewport = { root: scrollRef, amount: 0.55, once: false };

  return (
    <div className="relative h-64 w-64 md:h-72 md:w-72">
      <div className="absolute inset-0 z-10 overflow-hidden bg-zinc-900 shadow-2xl">
        {thumbnail(projects[0])}
      </div>

      {FAN.map((card, index) => (
        <motion.div
          key={index}
          className="absolute inset-0 overflow-hidden bg-zinc-900 shadow-2xl"
          initial={{ opacity: 0, x: 0, y: 0, rotate: -8, scale: 0.98 }}
          whileInView={{ opacity: 0.72, x: card.x, y: card.y, rotate: card.r, scale: 1 }}
          viewport={viewport}
          transition={{ delay: card.delay, duration: 0.55, ease: EASE_OUT_EXPO }}
          style={{ zIndex: card.z }}
        >
          {thumbnail(projects[index + 1])}
        </motion.div>
      ))}
    </div>
  );
}
