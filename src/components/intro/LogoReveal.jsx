import React from "react";
import { motion, useTransform } from "framer-motion";
import LogoPaths, { LOGO_HEIGHT, LOGO_WIDTH } from "../brand/LogoPaths.jsx";
import VideoMirror from "../media/VideoMirror.jsx";
import useViewportSize from "../../hooks/useViewportSize.js";

// Pantalla inicial: el video de fondo se ve a través del logo, que crece con el scroll.
// Trabaja en coordenadas de píxel del viewport porque es una máscara SVG a pantalla completa.
// El video no se descarga acá: se replica el video maestro del inicio (`videoRef`).
export default function LogoReveal({ smooth, maskScale, videoRef, enabled }) {
  const whiteOpacity = useTransform(smooth, [0, 0.12, 0.42], [1, 0.45, 0]);
  const thermalOpacity = useTransform(smooth, [0, 1], [0.85, 1]);
  const viewport = useViewportSize();

  const logoBaseWidth = Math.min(Math.max(viewport.width * 0.22, 240), 460);
  const logoBaseHeight = logoBaseWidth * (LOGO_HEIGHT / LOGO_WIDTH);
  const logoBaseScale = logoBaseWidth / LOGO_WIDTH;

  // Centrado óptico: el isologo tiene más peso visual abajo, se sube un 4% del alto.
  const logoX = viewport.width / 2 - logoBaseWidth / 2;
  const logoY = viewport.height / 2 - logoBaseHeight / 2 - viewport.height * 0.04;
  const center = `${viewport.width / 2}px ${viewport.height / 2}px`;
  const logo = <g transform={`translate(${logoX} ${logoY}) scale(${logoBaseScale})`}><LogoPaths /></g>;

  return (
    <motion.svg
      className="pointer-events-none absolute inset-0 z-50 h-full w-full"
      viewBox={`0 0 ${viewport.width} ${viewport.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <mask id="vivoLogoMask" maskUnits="userSpaceOnUse" x="0" y="0" width={viewport.width} height={viewport.height}>
          <rect x="0" y="0" width={viewport.width} height={viewport.height} fill="black" />
          <motion.g style={{ scale: maskScale, transformOrigin: center }}>{logo}</motion.g>
        </mask>
      </defs>

      <motion.g mask="url(#vivoLogoMask)" style={{ opacity: thermalOpacity }}>
        <foreignObject x="0" y="0" width={viewport.width} height={viewport.height}>
          <VideoMirror
            sourceRef={videoRef}
            enabled={enabled}
            style={{
              width: `${viewport.width}px`,
              height: `${viewport.height}px`,
              filter: "contrast(1.15) saturate(1.15) brightness(0.95)",
            }}
          />
        </foreignObject>
      </motion.g>

      <motion.g style={{ scale: maskScale, transformOrigin: center, opacity: whiteOpacity }}>{logo}</motion.g>
    </motion.svg>
  );
}
