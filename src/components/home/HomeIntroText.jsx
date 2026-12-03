import React from "react";
import { motion, useTransform } from "framer-motion";
import { EASE_OUT_EXPO, EASE_REVEAL } from "../../lib/visualConstants.js";

const smallLabel = "text-[0.6875rem] font-light leading-none tracking-[-0.04em]";

// Texto "Agencia multimedial" sobre el video del inicio. Se desvanece al scrollear.
export default function HomeIntroText({ navReady, homeScrollY }) {
  // Valores en px: siguen al scroll del contenedor, que se mide en píxeles.
  const y = useTransform(homeScrollY, [0, 520], [0, -165]);
  const opacity = useTransform(homeScrollY, [0, 360, 520], [1, 0.55, 0]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      initial={false}
      animate={{ opacity: navReady ? [0, 0, 1] : 0 }}
      transition={{ duration: 1.7, times: [0, 0.72, 1], ease: EASE_REVEAL }}
    >
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <div className="absolute left-[4.1vw] top-1/2 -translate-y-1/2 text-white">
          <div className={`mb-[2.3vh] opacity-95 ${smallLabel}`}>born</div>

          <h1 className="text-[clamp(2.375rem,4.7vw,4.5rem)] font-light uppercase leading-[0.92] tracking-[0.12em]">
            <span className="block">AGENCIA</span>
            <span className="block">MULTIMEDIAL</span>
          </h1>

          <motion.div
            className="mt-[2.3vh] h-px w-[min(21vw,21.25rem)] origin-left bg-white/90"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: navReady ? 1 : 0 }}
            transition={{ duration: 1.15, delay: 1.25, ease: EASE_OUT_EXPO }}
          />

          <p className="mt-[2.2vh] max-w-[21.25rem] text-[clamp(0.875rem,1.28vw,1.1875rem)] font-light leading-[1.08] tracking-[-0.06em] text-white/95">
            Nos movemos fuera,<br />
            por lo que nos mueve dentro.
          </p>

          <div className="mt-[3.4vh] text-[0.625rem] font-light leading-none tracking-[-0.04em] opacity-95">content</div>
        </div>

        <div className={`absolute left-[49.2vw] top-[calc(50%-19.8vh)] text-white/95 ${smallLabel}`}>in</div>
        <div className={`absolute right-[4.2vw] top-[calc(50%-19.8vh)] text-white/95 ${smallLabel}`}>2026</div>
        <div className={`absolute left-[49.2vw] top-[calc(50%+14.9vh)] text-white/95 ${smallLabel}`}>in</div>
        <div className={`absolute right-[4.2vw] top-[calc(50%+14.9vh)] text-white/95 ${smallLabel}`}>movement</div>
      </motion.div>
    </motion.div>
  );
}
