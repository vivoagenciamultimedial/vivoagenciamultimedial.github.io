import React from "react";
import { motion, useAnimationFrame, useMotionValue } from "framer-motion";
import { EDGE_FADE_MASK } from "../../lib/visualConstants.js";

// Escenario de la órbita. Se mantiene en px a propósito: la trayectoria de los
// tiles se calcula en JS con estas mismas medidas (centro 600,400; radios 520x270).
const STAGE_WIDTH = 1200;
const ORBIT = { centerX: 600, centerY: 400, radiusX: 520, radiusY: 270, startAngle: 205, endAngle: -25, speed: 0.012 };

const TILES = [
  { bg: "linear-gradient(135deg,#ffd9c7,#ff9abc)", glow: "255,158,188" },
  { bg: "linear-gradient(135deg,#55d8df,#00c56f)", glow: "0,208,150" },
  { bg: "linear-gradient(135deg,#f3f3f3,#55565c)", glow: "205,205,210" },
  { bg: "linear-gradient(135deg,#5cc9ff,#f7c79b)", glow: "87,202,255" },
  { bg: "linear-gradient(135deg,#16499f,#007b72)", glow: "0,124,166" },
  { bg: "linear-gradient(135deg,#ff2b00,#ff5b00)", glow: "255,73,0" },
  { bg: "linear-gradient(135deg,#d8ffd0,#fff199)", glow: "225,239,142" },
  { bg: "linear-gradient(135deg,#0c6fff,#44d4ff)", glow: "18,129,255" },
  { bg: "linear-gradient(135deg,#2d2e37,#08080c)", glow: "120,125,145" },
  { bg: "linear-gradient(135deg,#e34a12,#1a0200)", glow: "236,72,20" },
  { bg: "linear-gradient(135deg,#ffc8d6,#ff9ab3)", glow: "255,163,192" },
  { bg: "linear-gradient(135deg,#39d6ff,#168bff)", glow: "48,199,255" },
];

export default function OrbitTiles() {
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[70px] z-0 h-[480px] -translate-x-1/2 overflow-hidden"
      style={{ width: STAGE_WIDTH, WebkitMaskImage: EDGE_FADE_MASK, maskImage: EDGE_FADE_MASK }}
    >
      {TILES.map((tile, i) => (
        <OrbitTile key={i} index={i} total={TILES.length} bg={tile.bg} glowColor={tile.glow} />
      ))}
    </div>
  );
}

function OrbitTile({ index, total, bg, glowColor }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotate = useMotionValue(0);
  const opacity = useMotionValue(1);
  const glow = useMotionValue(`0 0 18px rgba(${glowColor},.35)`);

  useAnimationFrame((time) => {
    const { centerX, centerY, radiusX, radiusY, startAngle, endAngle, speed } = ORBIT;
    const range = startAngle - endAngle;
    const raw = startAngle - ((index / total) * range + time * speed) % range;
    const angle = raw < endAngle ? raw + range : raw;
    const rad = (angle * Math.PI) / 180;

    const nextX = centerX + Math.cos(rad) * radiusX;
    const nextY = centerY - Math.sin(rad) * radiusY;

    const leftFade = Math.max(0, Math.min(1, (startAngle - angle) / 42));
    const rightFade = Math.max(0, Math.min(1, (angle - endAngle) / 42));
    const edgeFade = Math.min(1, leftFade, rightFade);

    x.set(nextX);
    y.set(nextY);
    rotate.set(angle - 90);
    opacity.set(edgeFade);
    const centerStrength = Math.max(0, 1 - Math.abs(nextX - centerX) / radiusX);
    glow.set(`0 0 ${14 + centerStrength * 35}px ${8 + centerStrength * 8}px rgba(${glowColor},${0.12 + centerStrength * 0.42})`);
  });

  return (
    <motion.div
      className="absolute h-[58px] w-[58px] rounded-full border border-white/20"
      style={{ background: bg, x, y, rotate, opacity, boxShadow: glow, translateX: "-50%", translateY: "-50%" }}
    />
  );
}
