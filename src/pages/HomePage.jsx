import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import HomeHero from "../components/home/HomeHero.jsx";
import HomeIntroText from "../components/home/HomeIntroText.jsx";
import ScrollWord from "../components/home/ScrollWord.jsx";
import OrbitTiles from "../components/home/OrbitTiles.jsx";
import RevealPair from "../components/home/RevealPair.jsx";
import StackedCards from "../components/home/StackedCards.jsx";
import { contact } from "../data/site.js";
import { EDGE_FADE_MASK } from "../lib/visualConstants.js";

// Las palabras se cruzan horizontalmente según dónde está su bloque en la pantalla:
// 0 = bloque centrado (palabras alineadas), positivo = todavía abajo, negativo = ya pasó.
// Medido en altos de pantalla, así el efecto se ve igual en cualquier resolución.
const WORD_POSITION_STOPS = [-2.4, -1.62, -0.77, 0, 0.7];
const WORD_SHIFT = [-1100, -670, -240, 0, 240];
const WORD_SHIFT_REVERSED = WORD_SHIFT.map((value) => -value);

const SCROLL_WORDS = [
  { word: "Resonancia", top: "top-0", reversed: false },
  { word: "Refracción", top: "top-[7.8125rem]", reversed: true },
  { word: "Atracción", top: "top-[15.625rem]", reversed: false },
];

const bodyText = "text-base leading-snug text-white/90";
const ctaButton = "vivo-button mx-auto mt-10 block px-12 py-3 text-[0.6875rem] uppercase tracking-[0.16em] text-white";

export default function HomePage({ scrollRef, contactBlockRef, onNav, navReady, videoRef, videoSrc, onVideoEnded }) {
  const [heroVisible, setHeroVisible] = useState(true);
  const wordsBlockRef = useRef(null);
  const orbitBlockRef = useRef(null);
  const homeScrollY = useMotionValue(0);
  const wordsPosition = useMotionValue(1);
  const orbitPosition = useMotionValue(2);
  const finalPosition = useMotionValue(2);

  // Posición de cada bloque relativa al alto del contenedor (0 = arriba de la pantalla).
  useEffect(() => {
    const page = scrollRef.current;
    if (!page) return;

    const updateScroll = () => {
      homeScrollY.set(page.scrollTop);
      const pageTop = page.getBoundingClientRect().top;
      const height = Math.max(page.clientHeight, 1);
      setHeroVisible(page.scrollTop < height);
      if (wordsBlockRef.current) {
        const block = wordsBlockRef.current.getBoundingClientRect();
        wordsPosition.set((block.top + block.height / 2 - pageTop - height / 2) / height);
      }
      if (orbitBlockRef.current) orbitPosition.set((orbitBlockRef.current.getBoundingClientRect().top - pageTop) / height);
      if (contactBlockRef.current) finalPosition.set((contactBlockRef.current.getBoundingClientRect().top - pageTop) / height);
    };

    updateScroll();
    page.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => { page.removeEventListener("scroll", updateScroll); window.removeEventListener("resize", updateScroll); };
  }, [scrollRef, contactBlockRef, homeScrollY, wordsPosition, orbitPosition, finalPosition]);

  const smoothWordsPosition = useSpring(wordsPosition, { stiffness: 650, damping: 42, mass: 0.35, restDelta: 0.0005 });
  const wordX = useTransform(smoothWordsPosition, WORD_POSITION_STOPS, WORD_SHIFT);
  const wordXReversed = useTransform(smoothWordsPosition, WORD_POSITION_STOPS, WORD_SHIFT_REVERSED);

  // El título y la línea de la órbita quedan en transición hasta el segundo encuadre.
  const orbitLineScale = useTransform(orbitPosition, [-0.85, -0.35, 0.32, 1.05], [1, 1, 0, 0]);
  const orbitTitleX1 = useTransform(orbitPosition, [-0.85, -0.1, 0.32, 1.05], [80, 0, -160, -220]);
  const orbitTitleX2 = useTransform(orbitPosition, [-0.85, -0.1, 0.32, 1.05], [-80, 0, 160, 220]);
  const finalLineScale = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [0, 1, 1, 0]);
  const finalTitleX1 = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [80, 0, 0, -220]);
  const finalTitleX2 = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [-80, 0, 0, 220]);

  return (
    <>
      <header className="vivo-full-height sticky top-0 z-0 overflow-hidden">
        <HomeHero playing={heroVisible} videoRef={videoRef} videoSrc={videoSrc} onEnded={onVideoEnded} />
        <HomeIntroText navReady={navReady} homeScrollY={homeScrollY} />
      </header>

      <section className="relative z-20 bg-black px-5 pb-28 pt-20 md:px-20">
        <div className="mx-auto max-w-5xl">
          {/* Bloque 1: Resonancia / Refracción / Atracción */}
          <div className="relative min-h-[40rem] md:min-h-[42.5rem]">
            <div ref={wordsBlockRef} className="relative left-1/2 h-[24.375rem] w-screen max-w-[80rem] -translate-x-1/2 overflow-visible text-[clamp(2.125rem,5vw,4.5rem)] font-light uppercase leading-[1.18] tracking-[0.04em] text-white">
              {SCROLL_WORDS.map(({ word, top, reversed }) => (
                <div key={word} className={`absolute left-1/2 ${top} -translate-x-1/2`}>
                  <ScrollWord
                    className="whitespace-nowrap"
                    style={{ x: reversed ? wordXReversed : wordX }}
                    width={840}
                  >
                    {word}
                  </ScrollWord>
                </div>
              ))}
            </div>
            <RevealPair>
              <div className={`mx-auto mt-8 max-w-[33.75rem] text-center ${bodyText}`}>
                Creemos que una marca viva resuena, refracta y atrae. Para eso, es necesario conectar con lo que realmente la mueve.
              </div>
              <button type="button" onClick={() => onNav("about")} className={`vivo-button-pink pointer-events-auto relative z-30 cursor-pointer ${ctaButton}`}>
                Conocenos
              </button>
            </RevealPair>
          </div>

          {/* Bloque 2: El movimiento empieza dentro */}
          <div ref={orbitBlockRef} className="relative left-1/2 mt-8 min-h-[50rem] w-screen max-w-[80rem] -translate-x-1/2 overflow-hidden">
            <OrbitTiles />
            <div className="relative z-10 mx-auto max-w-[90vw] pt-[19.375rem] text-center md:pt-[23.75rem]">
              <h2
                className="relative left-1/2 w-[75rem] -translate-x-1/2 text-[clamp(2.75rem,5.2vw,4.75rem)] font-light uppercase leading-[1.06] tracking-[0.04em]"
                style={{ WebkitMaskImage: EDGE_FADE_MASK, maskImage: EDGE_FADE_MASK }}
              >
                <motion.span className="block" style={{ x: orbitTitleX1 }}>EL MOVIMIENTO</motion.span>
                <motion.span className="block" style={{ x: orbitTitleX2 }}>EMPIEZA <em className="vivo-serif normal-case">dentro</em></motion.span>
              </h2>
              <motion.div className="mx-auto mt-10 h-px w-[min(28vw,18.75rem)] origin-center bg-white/80" style={{ scaleX: orbitLineScale }} />
              <RevealPair>
                <p className={`mx-auto mt-12 max-w-[29.375rem] ${bodyText}`}>
                  Descubrí cómo transformamos lo que mueve a cada marca en algo capaz de mover a otros.
                </p>
                <button type="button" onClick={() => onNav("portfolio")} className={`vivo-button-purple cursor-pointer ${ctaButton}`}>
                  Portfolio
                </button>
              </RevealPair>
            </div>
          </div>

          {/* Bloque 3: De sentirlo a hacerlo real (destino de "Contacto") */}
          <div ref={contactBlockRef} className="relative mx-auto mt-24 grid min-h-[min(45rem,100vh)] max-w-[73.75rem] grid-cols-1 items-center gap-12 md:grid-cols-[0.56fr_1.44fr] md:gap-20 md:px-0">
            <div className="order-2 flex justify-center md:order-1">
              <StackedCards scrollRef={scrollRef} />
            </div>
            <div className="order-1 flex flex-col items-end justify-center md:order-2">
              <h2 className="relative ml-auto w-full max-w-[43.75rem] overflow-visible text-right text-[clamp(2.1875rem,4.5vw,4.25rem)] font-light uppercase leading-[1.06] tracking-[0.04em] text-white">
                <motion.span className="block whitespace-nowrap" style={{ x: finalTitleX1 }}>DE SENTIRLO</motion.span>
                <motion.span className="block whitespace-nowrap" style={{ x: finalTitleX2 }}>
                  A HACERLO <em className="vivo-serif normal-case">real</em>
                </motion.span>
              </h2>
              <motion.div className="mx-auto mt-14 h-px w-[min(32vw,21.25rem)] origin-right bg-white/80 md:ml-auto md:mr-0" style={{ scaleX: finalLineScale }} />
              <RevealPair>
                <p className={`mx-auto mt-12 max-w-[28.125rem] md:ml-auto md:mr-0 md:text-right ${bodyText}`}>
                  Demos forma a eso que todavía no encontraste cómo expresar.
                </p>
                <a href={`mailto:${contact.email}`} className="vivo-button vivo-button-blue mx-auto mt-10 block w-fit px-12 py-3 text-center text-[0.6875rem] uppercase tracking-[0.16em] text-white md:ml-auto md:mr-0">
                  Trabajemos juntos
                </a>
              </RevealPair>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
