import React, { useId } from "react";
import { motion, useReducedMotion } from "framer-motion";

// A static text layer: scrolling changes only its transform. No video copies,
// pixel readbacks, canvas loops, blur passes or animated SVG masks.
export default function ScrollWord({ children, className, style, width = 760 }) {
  const gradientId = useId().replace(/:/g, "");
  const reduceMotion = useReducedMotion();
  const word = String(children).toUpperCase();
  return (
    <motion.div className={className} style={{ ...style, x: reduceMotion ? 0 : style?.x, lineHeight: 0, position: "relative", willChange: reduceMotion ? "auto" : "transform" }}>
      <span className="sr-only">{word}</span>
      <svg viewBox={'0 0 ' + width + ' 120'} className="block h-[1em] max-w-[100vw] overflow-visible" style={{ width: width + 'px' }} aria-hidden="true">
        <defs><linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="0" gradientUnits="objectBoundingBox">
          <stop offset="0" stopColor="#b9bbad" /><stop offset="0.5" stopColor="#d8d5d0" /><stop offset="1" stopColor="#bba8b0" />
        </linearGradient></defs>
        <text x={width / 2} y="98" fontSize="96" fontWeight="300" fontFamily='"Inter", sans-serif' letterSpacing="5" textAnchor="middle" fill={'url(#' + gradientId + ')'}>{word}</text>
      </svg>
    </motion.div>
  );
}
