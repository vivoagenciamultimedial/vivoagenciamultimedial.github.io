import React, { useMemo } from "react";
import { motion } from "framer-motion";
import LiveLightRays from "./LiveLightRays.jsx";
import VideoMirror from "../media/VideoMirror.jsx";

// Geometría interna del SVG (unidades de viewBox, no CSS).
const VIEWBOX_HEIGHT = 120;
const TEXT_BASELINE = 98;
const textProps = { fontSize: "96", fontWeight: "300", fontFamily: '"Inter", sans-serif', letterSpacing: "5", textAnchor: "middle" };

// Palabra gigante rellena con el video de fondo + rayos de luz.
// `width` es el ancho del viewBox; el SVG se escala con la tipografía (alto = 1em).
// `videoRef` apunta al video maestro del inicio: acá sólo se replica, no se descarga otra vez.
export default function VideoMaskedWord({ children, className, style, width = 760, videoRef }) {
  const word = String(children).toUpperCase();

  const maskId = useMemo(
    () => `video-text-mask-${String(children).toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
    [children]
  );

  return (
    <motion.div className={className} style={{ ...style, lineHeight: 0, position: "relative" }}>
      <svg viewBox={`0 0 ${width} ${VIEWBOX_HEIGHT}`} className="block h-[1em] max-w-[100vw] overflow-visible" style={{ width: `${width}px` }} aria-hidden="true">
        <defs>
          <clipPath id={`${maskId}-clip`} clipPathUnits="userSpaceOnUse">
            <text x={width / 2} y={TEXT_BASELINE} {...textProps}>{word}</text>
          </clipPath>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height={VIEWBOX_HEIGHT}>
            <rect x="0" y="0" width={width} height={VIEWBOX_HEIGHT} fill="black" />
            <text x={width / 2} y={TEXT_BASELINE} fill="white" {...textProps}>{word}</text>
          </mask>
        </defs>

        <foreignObject x="0" y="-60" width={width} height="240" style={{ overflow: "visible", pointerEvents: "none" }}>
          <LiveLightRays videoRef={videoRef} text={String(children)} width={width} />
        </foreignObject>
        <g clipPath={`url(#${maskId}-clip)`}>
          <foreignObject x="-2" y="0" width={width + 4} height={VIEWBOX_HEIGHT} style={{ overflow: "hidden" }}>
            <VideoMirror
              sourceRef={videoRef}
              style={{
                width: "calc(100% + 4px)",
                marginLeft: "-2px",
                height: `${VIEWBOX_HEIGHT}px`,
                opacity: 0.88,
                filter: "blur(9px) contrast(1.04) saturate(1.25) brightness(1.15)",
              }}
            />
          </foreignObject>
        </g>
        <text
          x={width / 2}
          y={TEXT_BASELINE}
          fill="white"
          opacity="0.16"
          {...textProps}
          style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.58)", strokeWidth: 1.6 }}
        >
          {word}
        </text>
      </svg>
    </motion.div>
  );
}
