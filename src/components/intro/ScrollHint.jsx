import React from "react";
import { motion } from "framer-motion";

// Indicador "move inside to reveal" de la pantalla inicial.
export default function ScrollHint({ opacity }) {
  return (
    <div className="absolute bottom-[7vh] left-1/2 z-40 -translate-x-1/2">
      <motion.div
        className="flex w-max flex-col items-center justify-center whitespace-nowrap text-center font-light text-white"
        style={{ opacity, fontSize: "clamp(0.9375rem, 1.25vw, 1.1875rem)", letterSpacing: "0" }}
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
      >
        <span style={{ textShadow: "0 0 5px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.75), 0 0 30px rgba(255,255,255,.5), 0 0 52px rgba(255,255,255,.3)" }}>
          move <em className="vivo-serif normal-case">inside</em> to reveal
        </span>
        <div className="mt-2 text-lg leading-none" aria-hidden="true">⌄</div>
      </motion.div>
    </div>
  );
}
