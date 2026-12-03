import React, { useEffect, useRef, useState } from "react";
import { animate, motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import LogoReveal from "./components/intro/LogoReveal.jsx";
import ScrollHint from "./components/intro/ScrollHint.jsx";
import SiteShell from "./components/layout/SiteShell.jsx";
import { backgroundVideos } from "./data/site.js";
import { EASE_OUT_SOFT } from "./lib/visualConstants.js";

const clamp01 = (value) => Math.min(1, Math.max(0, value));

// Cuánto avanza la intro por cada píxel de desplazamiento.
const WHEEL_STEP = 0.00045;   // rueda: ~2200px de rueda para abrirla (tope de 100px por evento)
const TOUCH_STEP = 0.0025;    // dedo: un deslizamiento de ~400px la abre
const KEYS_OPEN = ["ArrowDown", "PageDown", " ", "Spacebar", "Enter"];
const KEYS_CLOSE = ["ArrowUp", "PageUp"];

// Raíz de la web: controla la intro del logo y el video de fondo.
// El video de fondo es UNO solo (vive en el inicio); la intro y las palabras lo replican.
export default function App() {
  const reduceMotion = useReducedMotion();
  // Small/touch screens enter directly: no fullscreen SVG/foreignObject mask
  // can cover the content or trap touch scrolling on Safari.
  const [compactEntry, setCompactEntry] = useState(() => typeof window !== "undefined" && window.matchMedia("(max-width: 640px), (pointer: coarse)").matches);
  const [introOpen, setIntroOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const [backgroundVideoIndex, setBackgroundVideoIndex] = useState(0);
  const masterVideoRef = useRef(null);
  const pageRef = useRef(null);
  const introProgressRef = useRef(0);
  const introAnimationRef = useRef(null);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 110, damping: 28, mass: 0.8 });

  useEffect(() => {
    const unsubscribe = smooth.on("change", (latest) => setIntroOpen(latest >= 0.985));
    return () => unsubscribe();
  }, [smooth]);

  const setIntroProgress = (value) => {
    introProgressRef.current = value;
    progress.set(value);
  };

  const animateIntroTo = (target, duration) => {
    introAnimationRef.current?.stop?.();
    introAnimationRef.current = animate(introProgressRef.current, target, {
      duration,
      ease: EASE_OUT_SOFT,
      onUpdate: setIntroProgress,
    });
  };

  // Click en el logo: vuelve a la pantalla de la intro.
  const goToFrameOne = () => {
    if (compactEntry) {
      setActivePage("home");
      requestAnimationFrame(() => pageRef.current?.scrollTo({ top: 0, behavior: "instant" }));
      return;
    }
    const runRevealBack = () => animateIntroTo(0, 0.38);

    if (activePage === "home") {
      const page = pageRef.current;
      const currentScroll = page?.scrollTop ?? 0;

      if (currentScroll > 2 && page) {
        const start = currentScroll;
        const duration = Math.min(980, Math.max(460, start * 0.28));

        introAnimationRef.current?.stop?.();
        animate(start, 0, {
          duration: duration / 1000,
          ease: EASE_OUT_SOFT,
          onUpdate: (latest) => {
            page.scrollTop = latest;
            if (latest < 120 && introProgressRef.current > 0) setIntroProgress(clamp01(latest / 120));
          },
          onComplete: runRevealBack,
        });
        return;
      }

      runRevealBack();
      return;
    }

    setActivePage("home");
    pageRef.current?.scrollTo({ top: 0, behavior: "instant" });
    setIntroProgress(0);
  };

  useEffect(() => {
    const query = window.matchMedia("(max-width: 640px), (pointer: coarse)");
    const update = () => setCompactEntry(query.matches);
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  // La intro se controla con rueda, dedo o teclado en lugar de scrollear la página.
  useEffect(() => {
    if (compactEntry) return;
    const isAtTop = () => !pageRef.current || pageRef.current.scrollTop <= 2;

    // ¿Este gesto le corresponde a la intro? (avanzar mientras está cerrada, o volver estando arriba de todo)
    const shouldScrub = (direction) =>
      activePage === "home" && (introProgressRef.current < 1 || (isAtTop() && direction < 0));

    const scrub = (amount) => {
      introAnimationRef.current?.stop?.();
      const next = clamp01(introProgressRef.current + amount);
      setIntroProgress(next);
      if (pageRef.current && next < 1) pageRef.current.scrollTop = 0;
    };

    // Rueda del mouse / touchpad
    const onWheel = (e) => {
      if (!shouldScrub(e.deltaY)) return;
      e.preventDefault();
      const wheelPixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      scrub(Math.max(-100, Math.min(100, wheelPixels)) * WHEEL_STEP);
    };

    // Pantallas táctiles: deslizar hacia arriba abre, hacia abajo (estando arriba) cierra.
    let lastTouchY = null, startTouchY = null;
    const onTouchStart = (e) => { startTouchY = lastTouchY = e.touches[0]?.clientY ?? null; };
    const onTouchMove = (e) => {
      const y = e.touches[0]?.clientY;
      if (lastTouchY === null || y === undefined) return;
      const delta = lastTouchY - y; // positivo = el dedo sube = avanzar
      lastTouchY = y;
      if (!shouldScrub(delta)) return;
      e.preventDefault();
      scrub(delta * TOUCH_STEP);
    };
    const onTouchEnd = () => {
      if (activePage === "home" && introProgressRef.current > 0 && introProgressRef.current < 1) {
        const travel = (startTouchY ?? 0) - (lastTouchY ?? 0);
        animateIntroTo(travel > 40 || introProgressRef.current > 0.2 ? 1 : 0, 0.35);
      }
      lastTouchY = startTouchY = null;
    };

    // Teclado: flecha abajo / AvPág / espacio / Enter abren; flecha arriba / RePág cierran.
    const onKeyDown = (e) => {
      const target = e.target;
      if (target instanceof HTMLElement && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      const opening = KEYS_OPEN.includes(e.key);
      const closing = KEYS_CLOSE.includes(e.key);
      if (!opening && !closing) return;
      // Enter y espacio sobre un botón o link mantienen su comportamiento normal.
      if ((e.key === "Enter" || e.key === " ") && target instanceof HTMLElement && target.closest("button, a")) return;
      if (!shouldScrub(opening ? 1 : -1)) return;
      if (opening && introProgressRef.current >= 1) return;
      if (closing && introProgressRef.current <= 0) return;
      e.preventDefault();
      animateIntroTo(opening ? 1 : 0, 0.9);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: false });
    window.addEventListener("touchend", onTouchEnd);
    window.addEventListener("touchcancel", onTouchEnd);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
      window.removeEventListener("touchcancel", onTouchEnd);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [progress, activePage, compactEntry]);

  const maskScale = useTransform(smooth, (value) => Math.pow(44, clamp01(value)));
  const maskOpacity = useTransform(smooth, [0, 0.985, 1], [1, 1, 0]);
  const fullSceneOpacity = useTransform(smooth, [0, 0.985, 1], [0, 0, 1]);
  const hintOpacity = useTransform(smooth, [0, 0.2], [1, 0]);

  const videoSrc = backgroundVideos[backgroundVideoIndex];
  const playNextBackgroundVideo = () => setBackgroundVideoIndex((current) => (current + 1) % backgroundVideos.length);

  return (
    <main className="vivo-site vivo-full-height relative w-full overflow-hidden bg-black text-white">
      <motion.div className="absolute inset-0 z-10 bg-black" style={{ opacity: compactEntry ? 1 : fullSceneOpacity }}>
        <SiteShell
          refEl={pageRef}
          canScroll={compactEntry || introOpen}
          activePage={activePage}
          setActivePage={setActivePage}
          onLogoClick={goToFrameOne}
          navReady={compactEntry || introOpen}
          videoRef={masterVideoRef}
          videoSrc={videoSrc}
          onVideoEnded={playNextBackgroundVideo}
        />
      </motion.div>

      {!compactEntry && <motion.section className="absolute inset-0 z-20 bg-black" style={{ opacity: maskOpacity, pointerEvents: introOpen ? "none" : "auto" }}>
        <LogoReveal enabled={activePage === "home" && !introOpen} smooth={smooth} maskScale={maskScale} videoRef={masterVideoRef} />
        <ScrollHint opacity={hintOpacity} />
        {!introOpen && <button type="button" onClick={() => {
          if (reduceMotion) {
            introAnimationRef.current?.stop?.(); setIntroProgress(1); smooth.jump(1); setIntroOpen(true);
          } else animateIntroTo(1, 1.8);
        }} className="absolute bottom-[2vh] left-1/2 z-[60] -translate-x-1/2 rounded border border-white/40 bg-black/60 px-5 py-2 text-xs uppercase tracking-widest text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#ff6a00]">Entrar al sitio</button>}
      </motion.section>}
    </main>
  );
}
