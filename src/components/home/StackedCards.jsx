import React from "react";
import { motion } from "framer-motion";
import { EASE_OUT_EXPO } from "../../lib/visualConstants.js";

const CARD_FILL = "h-full w-full bg-[radial-gradient(circle_at_45%_35%,#ff6b2a,transparent_18%),radial-gradient(circle_at_60%_60%,#1c54ff,transparent_22%),linear-gradient(135deg,#111,#2f254c_42%,#050505)]";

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
        <div className={`${CARD_FILL} opacity-95`} />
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
          <div className={CARD_FILL} />
        </motion.div>
      ))}
    </div>
  );
}
