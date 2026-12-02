import PortfolioVideo from "./PortfolioVideo.jsx";
import Project3DMedia from "./Project3DMedia.jsx";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { animate, motion, useAnimationFrame, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from "framer-motion";

export default function VivoParallaxPrototype() {
  const [introOpen, setIntroOpen] = useState(false);
  const [activePage, setActivePage] = useState("home");
  const backgroundVideos = ["/videos/web/bg-inicio.mp4", "/videos/web/brandboard-animated.mp4", "/videos/web/piloto-final.mp4"];
  const [backgroundVideoIndex, setBackgroundVideoIndex] = useState(0);
  const backgroundVideoTime = useMotionValue(0);
  const setBackgroundVideoTime = (time) => backgroundVideoTime.set(time);
  const pageRef = useRef(null);
  const introProgressRef = useRef(0);
  const introAnimationRef = useRef(null);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 110, damping: 28, mass: 0.8 });

  useEffect(() => {
    const unsubscribe = smooth.on("change", (latest) => {
      setIntroOpen(latest >= 0.985);
    });

    return () => unsubscribe();
  }, [smooth]);

  const goToFrameOne = () => {
    const runRevealBack = () => {
      introAnimationRef.current?.stop?.();
      introAnimationRef.current = animate(introProgressRef.current, 0, {
        duration: 0.38,
        ease: [0.18, 0.9, 0.32, 1],
        onUpdate: (latest) => {
          introProgressRef.current = latest;
          progress.set(latest);
        },
      });
    };

    if (activePage === "home") {
      const page = pageRef.current;
      const currentScroll = page?.scrollTop ?? 0;

      if (currentScroll > 2 && page) {
        const start = currentScroll;
        const duration = Math.min(980, Math.max(460, start * 0.28));

        introAnimationRef.current?.stop?.();
        animate(start, 0, {
          duration: duration / 1000,
          ease: [0.18, 0.9, 0.32, 1],
          onUpdate: (latest) => {
            page.scrollTop = latest;
            if (latest < 120 && introProgressRef.current > 0) {
              const revealProgress = Math.max(0, Math.min(1, latest / 120));
              introProgressRef.current = revealProgress;
              progress.set(revealProgress);
            }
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
    introProgressRef.current = 0;
    progress.set(0);
  };

  useEffect(() => {
    const clamp = (value) => Math.min(1, Math.max(0, value));

    const onWheel = (e) => {
      const page = pageRef.current;
      const atTop = !page || page.scrollTop <= 2;
      const currentProgress = introProgressRef.current;
      const shouldScrubIntro = activePage === "home" && (currentProgress < 1 || (atTop && e.deltaY < 0));

      if (!shouldScrubIntro) return;

      e.preventDefault();

      introAnimationRef.current?.stop?.();
      const wheelPixels = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? window.innerHeight : 1);
      const nextProgress = clamp(currentProgress + Math.max(-100, Math.min(100, wheelPixels)) * 0.00045);
      introProgressRef.current = nextProgress;
      progress.set(nextProgress);

      if (page && nextProgress < 1) {
        page.scrollTop = 0;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    return () => window.removeEventListener("wheel", onWheel);
  }, [progress, activePage]);

  const bg = useMemo(
    () =>
      "radial-gradient(ellipse at 46% 48%, rgba(255,255,255,.96) 0%, rgba(255,236,120,.88) 9%, rgba(255,94,0,.86) 18%, rgba(205,18,0,.78) 27%, transparent 39%), conic-gradient(from 232deg at 48% 48%, #fff1ba 0deg, #ff3300 35deg, #ff9800 70deg, #fff7a0 105deg, #e11b00 145deg, #ffe67a 190deg, #ff4a00 235deg, #fff0b0 285deg, #d71900 326deg, #fff1ba 360deg), radial-gradient(circle at 72% 38%, rgba(255,245,150,.88) 0%, rgba(255,122,0,.72) 21%, rgba(210,0,0,.48) 44%, transparent 62%), radial-gradient(circle at 22% 72%, rgba(255,40,0,.78), rgba(255,190,0,.48) 28%, transparent 58%)",
    []
  );

  const maskScale = useTransform(smooth, (value) => Math.pow(44, Math.max(0, Math.min(1, value))));
  const maskOpacity = useTransform(smooth, [0, 0.985, 1], [1, 1, 0]);
  const whiteWashOpacity = useTransform(smooth, [0, 1], [0, 0]);
  const fullSceneOpacity = useTransform(smooth, [0, 0.985, 1], [0, 0, 1]);
  const fullSceneScale = useTransform(smooth, [0, 1], [1, 1]);
  const hintOpacity = useTransform(smooth, [0, 0.2], [1, 0]);

  return (
    <main className="relative h-screen w-full overflow-hidden bg-black text-white vivo-site">
      <motion.div className="absolute inset-0 z-10 bg-black" style={{ opacity: fullSceneOpacity, scale: fullSceneScale }}>
        <ScrollableSite refEl={pageRef} bg={bg} canScroll={introOpen} activePage={activePage} setActivePage={setActivePage} onLogoClick={goToFrameOne} navReady={introOpen} videoSrc={backgroundVideos[backgroundVideoIndex]} videoTime={backgroundVideoTime} onVideoTime={setBackgroundVideoTime} onVideoEnded={() => { setBackgroundVideoTime(0); setBackgroundVideoIndex((current) => (current + 1) % backgroundVideos.length); }} />
      </motion.div>

      <motion.section className="absolute inset-0 z-20 bg-black" style={{ opacity: maskOpacity, pointerEvents: introOpen ? "none" : "auto" }}>
        

        <LogoReveal bg={bg} smooth={smooth} maskScale={maskScale} videoSrc={backgroundVideos[backgroundVideoIndex]} videoTime={backgroundVideoTime} />

        <motion.div className="pointer-events-none absolute inset-0 z-20 bg-white" style={{ opacity: whiteWashOpacity }} />

        <div className="absolute bottom-[7vh] left-1/2 z-40 -translate-x-1/2">
          <motion.div
            className="flex w-max flex-col items-center justify-center whitespace-nowrap text-center text-white"
            style={{
              opacity: hintOpacity,
              fontFamily: 'Inter, sans-serif',
              fontWeight: 300,
              fontSize: "clamp(15px, 1.25vw, 19px)",
              letterSpacing: "0",
            }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: [0.45, 0, 0.55, 1] }}
          >
            <span style={{
              textShadow: "0 0 5px rgba(255,255,255,.95), 0 0 14px rgba(255,255,255,.75), 0 0 30px rgba(255,255,255,.5), 0 0 52px rgba(255,255,255,.3)",
            }}>move <em className="vivo-serif normal-case" style={{fontWeight:400}}>inside</em> to reveal</span>
            <div className="mt-2 text-lg leading-none" aria-hidden="true">⌄</div>
          </motion.div>
        </div>
      </motion.section>
    </main>
  );
}

function LogoReveal({ bg, smooth, maskScale, videoSrc, videoTime = 0 }) {
  const whiteOpacity = useTransform(smooth, [0, 0.12, 0.42], [1, 0.45, 0]);
  const thermalOpacity = useTransform(smooth, [0, 1], [0.85, 1]);
  const videoRef = useRef(null);
  const [viewport, setViewport] = useState({ width: 1920, height: 1080 });

  useEffect(() => {
    const updateViewport = () => {
      setViewport({ width: window.innerWidth, height: window.innerHeight });
    };

    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    videoRef.current?.play?.().catch(() => {});
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    const sync = (time) => {
      if (video && video.readyState >= 1 && Number.isFinite(time) && Math.abs(video.currentTime - time) > 0.3) video.currentTime = time;
    };
    sync(videoTime?.get?.() ?? videoTime);
    return videoTime?.on?.("change", sync);
  }, [videoTime, videoSrc]);

  const logoBaseWidth = Math.min(Math.max(viewport.width * 0.22, 240), 460);
  const logoBaseHeight = logoBaseWidth * (579.97 / 1384.19);
  const logoBaseScale = logoBaseWidth / 1384.19;

  // Optical centering for the VIVO mark in fullscreen.
  // The SVG path has uneven visual weight, so we compensate with fixed viewport-based offsets.
  const logoX = viewport.width / 2 - logoBaseWidth / 2 - viewport.width * 0.0;
  const logoY = viewport.height / 2 - logoBaseHeight / 2 - viewport.height * 0.04;

  return (
    <motion.svg
      className="absolute inset-0 z-50 h-full w-full pointer-events-none"
      viewBox={`0 0 ${viewport.width} ${viewport.height}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <mask id="vivoLogoMask" maskUnits="userSpaceOnUse" x="0" y="0" width={viewport.width} height={viewport.height}>
          <rect x="0" y="0" width={viewport.width} height={viewport.height} fill="black" />
          <motion.g style={{ scale: maskScale, transformOrigin: `${viewport.width / 2}px ${viewport.height / 2}px` }}>
            <g transform={`translate(${logoX} ${logoY}) scale(${logoBaseScale})`}><LogoPaths /></g>
          </motion.g>
        </mask>
      </defs>

      <motion.g mask="url(#vivoLogoMask)" style={{ opacity: thermalOpacity }}>
        <foreignObject x="0" y="0" width={viewport.width} height={viewport.height}>
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            style={{
              width: "100vw",
              height: "100vh",
              objectFit: "cover",
              filter: "contrast(1.15) saturate(1.15) brightness(0.95)",
            }}
          />
        </foreignObject>
      </motion.g>

      <motion.g style={{ scale: maskScale, transformOrigin: `${viewport.width / 2}px ${viewport.height / 2}px`, opacity: whiteOpacity }}>
        <g transform={`translate(${logoX} ${logoY}) scale(${logoBaseScale})`}><LogoPaths /></g>
      </motion.g>
    </motion.svg>
  );
}

function LogoPaths() {
  return <g fill="white">
      <path d="M441.92,313.66v266.31h69.2V254.97Q475.36,281.07,441.92,313.66Z" />
      <path d="M919.78,169.57l-152.34,334.45-150.73-324.74q-31.92,11.45-61.6,26.38c-1.04.54-2.16,1.08-3.2,1.62l176.97,372.69h72.17l192.89-410.4H919.78Z" />
      <path d="M1315.34,513.43q-3.75,3.48-7.64,6.79c-44.06,37.43-101.85,57.66-159.72,59.61-74.75,2.52-169.67-29.85-206.6-100.35,5.74-2.25,11.38-4.9,17.03-7.43,3.84,5.12,9.2,9.57,14.08,14.02,53.05,49.62,134.17,61.53,201.2,35.81,74.81-28.71,112.72-100.69,93.38-179.61-12.87-52.55-48.6-97.54-92.08-129.75-23.33-17.29-48.82-31.23-75.4-42.95-22.97-10.13-46.76-18.62-70.67-26.19-120.36-38.14-251.66-54.71-372.65-18.63-30.77,9.17-60.36,21.6-88.63,36.67q-5.28,2.79-10.5,5.72c-1.43.8-2.85,1.61-4.28,2.43-48.01,27.52-92.07,62.44-131.49,101.39-66.27,65.47-121.79,141.29-170.4,220.76-49.14,80.34-81.16,98.42-116.05,79.58-2.25-1.67-13.17-6.84-20.77-17.08-14.38-19.4-26.13-40.64-35.07-63.07-15.05-37.76-30.44-75.24-42.55-114.25q-4.98-16-9.4-32.17C11.59,287.91-2.43,228.84.35,169.57c.28-6.24.76-12.77,1.44-19.54C6.4,104.18,16.26,55,55.74,26.25,74.14,12.85,96.19,4.9,118.71,1.61c19.29-2.82,39.39-2.26,57.75,4.32,17.7,6.35,33.23,18.16,45.05,32.8,15.73,19.5,24.76,43.53,28.72,68.09,3.67,22.71-.92,44.47-8.88,62.75h-18.85c4.23-16.41,4.76-38.45.34-59.42,0,0-13.78-60.1-78.97-60.1-30.17,0-60.55,10.15-79.85,39.31-15.85,23.94-23.57,56.19-26.23,80.21-.89,7.92-1.22,15.95-1.11,23.95.67,47.89,13.11,95.95,26.66,141.62,18.27,61.68,43.85,124.15,87.53,172.39,54.85-84.21,98.7-176.21,161.31-255.21,22.96-29.17,47.7-56.94,74.28-82.75,35.53-34.54,74.34-65.6,116.55-91.92q14.13-8.82,28.57-16.48,13.58-7.24,27.4-13.49c2.78-1.28,5.58-2.51,8.37-3.7C651.09,7.9,741.68-3.12,836.67.82c98.38,4.08,194.28,14.92,283.42,56.74,56.39,26.47,119.44,64.02,169.78,112.01,51.57,49.13,89.83,109.21,93.99,179.5C1387.48,410.29,1360.23,471.65,1315.34,513.43Z" />
  </g>;
}

function LiveLightRays({ videoRef, text, width }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const source = document.createElement("canvas");
    source.width = Math.ceil(width / 2); source.height = 120;
    const s = source.getContext("2d", { willReadFrequently: true });
    s.setTransform(0.5, 0, 0, 0.5, 0, 0);
    ctx.setTransform(0.5, 0, 0, 0.5, 0, 0);
    const edgeFade = ctx.createLinearGradient(0, 0, width, 0);
    edgeFade.addColorStop(0, "transparent");
    edgeFade.addColorStop(0.08, "black");
    edgeFade.addColorStop(0.92, "black");
    edgeFade.addColorStop(1, "transparent");
    let frame, last = 0, visible = false;
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);
    const draw = (now) => {
      frame = requestAnimationFrame(draw);
      const video = videoRef.current;
      if (!visible || now - last < 30 || document.hidden || !video || video.readyState < 2) return;
      last = now;
      s.clearRect(0, 0, width, 240);
      s.globalCompositeOperation = "source-over";
      s.font = '300 96px Inter, sans-serif'; s.textAlign = "center";
      s.letterSpacing = "5px"; s.fillStyle = "white";
      s.fillText(text.toUpperCase(), width / 2, 158);
      s.globalCompositeOperation = "source-in";
      const scale = Math.max(width / video.videoWidth, 120 / video.videoHeight);
      s.drawImage(video, (width - video.videoWidth * scale) / 2, 60 + (120 - video.videoHeight * scale) / 2, video.videoWidth * scale, video.videoHeight * scale);
      const pixels = s.getImageData(0, 0, source.width, source.height);
      for (let i = 0; i < pixels.data.length; i += 4) {
        const light = Math.max(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]) / 255;
        pixels.data[i + 3] *= Math.max(0, (light - 0.12) / 0.88) ** 1.25;
      }
      s.putImageData(pixels, 0, 0);
      ctx.clearRect(0, 0, width, 240);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.65;
      ctx.filter = "blur(7px)";
      ctx.drawImage(source, 0, 0, width, 240);
      ctx.filter = "blur(2px)";
      // Fixed central vanishing point: light radiates through the letterforms.
      const originX = width / 2;
      const originY = 120;
      for (let step = 40; step > 0; step--) {
        const distance = step / 40;
        const expansion = 1 + distance * 0.38;
        ctx.globalAlpha = 0.065 * (1 - distance) ** 2;
        ctx.drawImage(source, originX * (1 - expansion), originY * (1 - expansion), width * expansion, 240 * expansion);
      }
      ctx.globalAlpha = 1;
      // Fade the render target edges so projected light never exposes its bounds.
      ctx.filter = "none";
      ctx.globalCompositeOperation = "destination-in";
      ctx.fillStyle = edgeFade;
      ctx.fillRect(0, 0, width, 240);
    };
    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [text, width, videoRef]);
  return <canvas ref={canvasRef} width={Math.ceil(width / 2)} height={120} aria-hidden="true" style={{ display: "block", width: "100%", height: "100%", pointerEvents: "none", mixBlendMode: "screen" }} />;
}

function VideoMaskedWord({ children, className, style, width = 760, videoSrc = "/videos/web/bg-inicio.mp4", videoTime = 0 }) {
  const videoRef = useRef(null);
  const visibleRef = useRef(false);

  useEffect(() => {
    const video = videoRef.current;
    const update = () => {
      if (visibleRef.current && !document.hidden) {
        const time = videoTime?.get?.() ?? 0;
        if (video.readyState >= 1 && Math.abs(video.currentTime - time) > 0.3) video.currentTime = time;
        video.play().catch(() => {});
      } else video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => { visibleRef.current = entry.isIntersecting; update(); });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    return () => { observer.disconnect(); document.removeEventListener("visibilitychange", update); video.pause(); };
  }, [videoTime, videoSrc]);

  useEffect(() => {
    const video = videoRef.current;
    const sync = (time) => {
      if (visibleRef.current && !document.hidden && video && video.readyState >= 1 && Number.isFinite(time) && Math.abs(video.currentTime - time) > 0.3) video.currentTime = time;
    };
    sync(videoTime?.get?.() ?? videoTime);
    return videoTime?.on?.("change", sync);
  }, [videoTime, videoSrc]);

  const maskId = useMemo(
    () => `video-text-mask-${String(children).toLowerCase().replace(/[^a-z0-9]/g, "-")}`,
    [children]
  );

  return (
    <motion.div className={className} style={{...style, lineHeight: 0, position: "relative"}}>
      <svg viewBox={`0 0 ${width} 120`} className="block h-[1em] max-w-[100vw] overflow-visible" style={{ width: `${width}px` }} aria-hidden="true">
        <defs>
          <clipPath id={`${maskId}-clip`} clipPathUnits="userSpaceOnUse">
            <text x={width / 2} y="98" fontSize="96" fontWeight="300" fontFamily='"Inter", sans-serif' letterSpacing="5" textAnchor="middle">{String(children).toUpperCase()}</text>
          </clipPath>
          <mask id={maskId} maskUnits="userSpaceOnUse" x="0" y="0" width={width} height="120">
            <rect x="0" y="0" width={width} height="120" fill="black" />
            <text
              x={width / 2}
              y="98"
              fill="white"
              fontSize="96"
              fontWeight="300"
              fontFamily='"Inter", sans-serif'
              letterSpacing="5"
              textAnchor="middle"
            >
              {String(children).toUpperCase()}
            </text>
          </mask>
        </defs>

        <foreignObject x="0" y="-60" width={width} height="240" style={{ overflow: "visible", pointerEvents: "none" }}>
          <LiveLightRays videoRef={videoRef} text={String(children)} width={width} />
        </foreignObject>
        <g clipPath={`url(#${maskId}-clip)`}>
        <foreignObject
          x="-2"
          y="0"
          width={width + 4}
          height="120"
          style={{ overflow: "hidden" }}
        >
          <video
            ref={videoRef}
            src={videoSrc}
            autoPlay
            muted
            playsInline
            loop
            preload="auto"
            style={{
              width: "calc(100% + 4px)",
              marginLeft: "-2px",
              height: "120px",
              objectFit: "cover",
              opacity: 0.88,
              filter: "blur(9px) contrast(1.04) saturate(1.25) brightness(1.15)",
            }}
          />
        </foreignObject>
        </g>
        <text
          x={width / 2}
          y="98"
          fill="white"
          opacity="0.16"
          fontSize="96"
          fontWeight="300"
          fontFamily='"Inter", sans-serif'
          letterSpacing="5"
          textAnchor="middle"
          style={{ paintOrder: "stroke", stroke: "rgba(0,0,0,.58)", strokeWidth: 1.6 }}
        >
          {String(children).toUpperCase()}
        </text>
      </svg>
    </motion.div>
  );
}

function RevealPair({ children }) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: false, amount: 0.7, margin: "0px 0px -80px 0px" }} variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.16 } } }}>
    {React.Children.map(children, (child) => <motion.div variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } } }}>{child}</motion.div>)}
  </motion.div>;
}

function ScrollableSite({ refEl, bg, canScroll, activePage, setActivePage, onLogoClick, navReady, videoSrc, videoTime, onVideoTime, onVideoEnded }) {
  const introBlockRef = useRef(null);
  const orbitBlockRef = useRef(null);
  const finalBlockRef = useRef(null);
  const homeScrollY = useMotionValue(0);
  const wordsPosition = useMotionValue(1);
  const orbitPosition = useMotionValue(2);
  const finalPosition = useMotionValue(2);

  useEffect(() => {
    const page = refEl.current;
    if (!page) return;

    const updateScroll = () => {
      homeScrollY.set(page.scrollTop);
      const pageTop = page.getBoundingClientRect().top;
      const height = Math.max(page.clientHeight, 1);
      if (introBlockRef.current) {
        const block = introBlockRef.current;
        const padding = parseFloat(getComputedStyle(block).paddingTop) || 0;
        wordsPosition.set((block.getBoundingClientRect().top + block.offsetHeight / 2 - pageTop - height / 2) / height);
      }
      if (orbitBlockRef.current) orbitPosition.set((orbitBlockRef.current.getBoundingClientRect().top - pageTop) / height);
      if (finalBlockRef.current) finalPosition.set((finalBlockRef.current.getBoundingClientRect().top - pageTop) / height);
    };

    updateScroll();
    page.addEventListener("scroll", updateScroll, { passive: true });
    window.addEventListener("resize", updateScroll);
    return () => { page.removeEventListener("scroll", updateScroll); window.removeEventListener("resize", updateScroll); };
  }, [refEl, homeScrollY, orbitPosition, finalPosition, activePage]);
  const { scrollYProgress: introTitleProgress } = useScroll({
    container: refEl,
    target: introBlockRef,
    offset: ["start 92%", "end 18%"],
  });
  // Keep the orbit title/line in transition longer so they settle only at the
  // second reference framing, instead of locking during the first visible stop.
  const staticLineScale = useTransform(orbitPosition, [-0.85, -0.35, 0.32, 1.05], [1, 1, 0, 0]);
  const finalLineScale = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [0, 1, 1, 0]);
  const { scrollYProgress: finalTitleProgress } = useScroll({
    container: refEl,
    target: finalBlockRef,
    offset: ["start end", "end start"],
  });

  const scrollToSection = (section) => {
    if (!refEl.current || !canScroll) return;

    if (activePage !== "home" && section === "home") {
      setActivePage("home");
      requestAnimationFrame(() => {
        refEl.current?.scrollTo({ top: 0, behavior: "instant" });
      });
      return;
    }

    if (section === "contact") {
      if (activePage !== "home") {
        setActivePage("home");
        requestAnimationFrame(() => finalBlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" }));
      } else {
        finalBlockRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return;
    }

    setActivePage(section);

    requestAnimationFrame(() => {
      refEl.current?.scrollTo({
        top: 0,
        behavior: "smooth",
      });
    });
  };

  const smoothTitleProgress = useSpring(homeScrollY, { stiffness: 650, damping: 42, mass: 0.35 });
  const movimientoX = useTransform(smoothTitleProgress, [120, 650, 1250, 1900, 2500], [240, 0, -240, -670, -1100]);
  const intensidadX = useTransform(smoothTitleProgress, [120, 650, 1250, 1900, 2500], [-240, 0, 240, 670, 1100]);
  const enfoqueX = useTransform(smoothTitleProgress, [120, 650, 1250, 1900, 2500], [240, 0, -240, -670, -1100]);
  const orbitTitleX1 = useTransform(orbitPosition, [-0.85, -0.1, 0.32, 1.05], [80, 0, -160, -220]);
  const orbitTitleX2 = useTransform(orbitPosition, [-0.85, -0.1, 0.32, 1.05], [-80, 0, 160, 220]);
  const finalTitleX1 = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [80, 0, 0, -220]);
  const finalTitleX2 = useTransform(finalPosition, [-0.8, -0.35, 0.32, 1.05], [-80, 0, 0, 220]);
  

  return (
    <section ref={refEl} className={`h-screen overflow-x-hidden bg-black ${canScroll ? "overflow-y-auto" : "overflow-hidden"}`}>
      <Nav onNav={scrollToSection} activePage={activePage} onLogoClick={onLogoClick} navReady={navReady} />

      {activePage === "portfolio" ? (
        <>
          <section className="relative z-40 min-h-screen bg-black px-8 pb-20 pt-24 text-white md:px-16">
            <PortfolioSection />
          </section>
          <Footer onNav={scrollToSection} onLogoClick={onLogoClick} />
        </>
      ) : activePage === "about" ? (
        <>
          <section className="relative z-40 min-h-screen bg-black pt-11 text-white">
            <AboutSection />
          </section>
          <Footer onNav={scrollToSection} onLogoClick={onLogoClick} />
        </>
      ) : (
        <>
      <header className="sticky top-0 z-0 h-screen overflow-hidden">
        <ThermalHero bg={bg} videoSrc={videoSrc} onEnded={onVideoEnded} onTimeUpdate={onVideoTime} />
        <HomeIntroText navReady={navReady} homeScrollY={homeScrollY} />
      </header>

      <section ref={introBlockRef} className="relative z-20 bg-black px-5 pb-28 pt-20 md:px-20">
        <div className="mx-auto max-w-5xl">
          <div className="relative min-h-[640px] md:min-h-[680px]">
            <div className="relative left-1/2 h-[390px] w-screen max-w-[1280px] -translate-x-1/2 overflow-visible text-[clamp(34px,5vw,72px)] font-light uppercase leading-[1.18] tracking-[0.04em] text-white">
              <div className="absolute left-1/2 top-[0px] -translate-x-1/2">
                <VideoMaskedWord
                  videoSrc={videoSrc} videoTime={videoTime}
                  className="whitespace-nowrap"
                  style={{ x: movimientoX }}
                  width={840}
                >
                  Resonancia
                </VideoMaskedWord>
              </div>
              <div className="absolute left-1/2 top-[125px] -translate-x-1/2">
                <VideoMaskedWord
                  videoSrc={videoSrc} videoTime={videoTime}
                  className="whitespace-nowrap"
                  style={{ x: intensidadX }}
                  width={840}
                >
                  Refracción
                </VideoMaskedWord>
              </div>
              <div className="absolute left-1/2 top-[250px] -translate-x-1/2">
                <VideoMaskedWord
                  videoSrc={videoSrc} videoTime={videoTime}
                  className="whitespace-nowrap"
                  style={{ x: enfoqueX }}
                  width={840}
                >
                  Atracción
                </VideoMaskedWord>
              </div>
            </div>
            <RevealPair>
            <div className="mx-auto mt-8 max-w-[540px] text-center text-base leading-snug text-white/90">
              Creemos que una marca viva resuena, refracta y atrae. Para eso, es necesario conectar con lo que realmente la mueve.
            </div>
            <button onClick={() => scrollToSection("about")} style={{ cursor: 'pointer', pointerEvents: 'auto' }} className="relative z-30 mx-auto mt-10 block vivo-button vivo-button-pink px-12 py-3 text-[11px] uppercase tracking-[0.16em] text-white">
              Conocenos
            </button>
            </RevealPair>
          </div>

          <div ref={orbitBlockRef} className="relative left-1/2 mt-8 min-h-[800px] w-screen max-w-[1280px] -translate-x-1/2 overflow-hidden">
            <OrbitTiles />
            <div className="relative z-10 mx-auto max-w-[90vw] pt-[310px] text-center md:pt-[380px]">
              <h2 className="relative left-1/2 w-[1200px] -translate-x-1/2 text-[clamp(44px,5.2vw,76px)] font-light uppercase leading-[1.06] tracking-[0.04em]" style={{
                WebkitMaskImage: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.08) 8%, rgba(0,0,0,.45) 14%, rgba(0,0,0,.8) 20%, black 28%, black 72%, rgba(0,0,0,.8) 80%, rgba(0,0,0,.45) 86%, rgba(0,0,0,.08) 92%, transparent 100%)",
                maskImage: "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.08) 8%, rgba(0,0,0,.45) 14%, rgba(0,0,0,.8) 20%, black 28%, black 72%, rgba(0,0,0,.8) 80%, rgba(0,0,0,.45) 86%, rgba(0,0,0,.08) 92%, transparent 100%)",
              }}>
                <motion.span className="block" style={{ x: orbitTitleX1 }}>EL MOVIMIENTO</motion.span>
                <motion.span className="block" style={{ x: orbitTitleX2 }}>EMPIEZA <em className="vivo-serif normal-case">dentro</em></motion.span>
              </h2>
              <motion.div
                className="mx-auto mt-10 h-px w-[min(28vw,300px)] origin-center bg-white/80"
                style={{ scaleX: staticLineScale }}
              />
              <RevealPair>
              <p className="mx-auto mt-12 max-w-[470px] text-base leading-snug text-white/90">
                Descubrí cómo transformamos lo que mueve a cada marca en algo capaz de mover a otros.
              </p>
              <button onClick={() => scrollToSection("portfolio")} style={{ cursor: 'pointer' }} className="mx-auto mt-10 block vivo-button vivo-button-purple px-12 py-3 text-[11px] uppercase tracking-[0.16em] text-white">
                Portfolio
              </button>
              </RevealPair>
            </div>
          </div>

          <div ref={finalBlockRef} className="relative mx-auto mt-24 grid min-h-[720px] max-w-[1180px] grid-cols-1 items-center gap-12 md:grid-cols-[0.56fr_1.44fr] md:gap-20 md:px-0">
            <div className="order-2 flex justify-center md:order-1 md:justify-center">
              <div className="relative h-64 w-64 md:h-72 md:w-72">
                <motion.div
                  className="absolute inset-0 z-10 -rotate-8 overflow-hidden bg-zinc-900 shadow-2xl"
                  initial={{ opacity: 1 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ root: refEl, amount: 0.55, once: false }}
                >
                  <div className="h-full w-full bg-[radial-gradient(circle_at_45%_35%,#ff6b2a,transparent_18%),radial-gradient(circle_at_60%_60%,#1c54ff,transparent_22%),linear-gradient(135deg,#111,#2f254c_42%,#050505)] opacity-95" />
                </motion.div>

                {[
                  { x: -18, y: 18, r: -16, delay: 0.12, z: 9 },
                  { x: 18, y: 10, r: 11, delay: 0.28, z: 8 },
                  { x: -8, y: -14, r: -7, delay: 0.44, z: 7 },
                ].map((card, index) => (
                  <motion.div
                    key={index}
                    className="absolute inset-0 overflow-hidden bg-zinc-900 shadow-2xl"
                    initial={{ opacity: 0, x: 0, y: 0, rotate: -8, scale: 0.98 }}
                    whileInView={{ opacity: 0.72, x: card.x, y: card.y, rotate: card.r, scale: 1 }}
                    viewport={{ root: refEl, amount: 0.55, once: false }}
                    transition={{ delay: card.delay, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    style={{ zIndex: card.z }}
                  >
                    <div className="h-full w-full bg-[radial-gradient(circle_at_45%_35%,#ff6b2a,transparent_18%),radial-gradient(circle_at_60%_60%,#1c54ff,transparent_22%),linear-gradient(135deg,#111,#2f254c_42%,#050505)]" />
                  </motion.div>
                ))}
              </div>
            </div>
            <div className="order-1 flex flex-col justify-center items-end md:order-2">
              <h2 className="relative ml-auto w-full max-w-[700px] overflow-visible text-right text-[clamp(35px,4.5vw,68px)] font-light uppercase leading-[1.06] tracking-[0.04em] text-white">
                <motion.span className="block whitespace-nowrap" style={{ x: finalTitleX1 }}>
                  DE SENTIRLO
                </motion.span>
                <motion.span className="block whitespace-nowrap" style={{ x: finalTitleX2 }}>
                  A HACERLO <em className="vivo-serif normal-case">real</em>
                </motion.span>
              </h2>
              <motion.div
                className="mx-auto mt-14 h-px w-[min(32vw,340px)] origin-right bg-white/80 md:ml-auto md:mr-0"
                style={{ scaleX: finalLineScale }}
              />
              <RevealPair>
              <p className="mx-auto mt-12 max-w-[450px] text-base leading-snug text-white/90 md:ml-auto md:mr-0 md:text-right">
                Demos forma a eso que todavía no encontraste cómo expresar.
              </p>
              <a href="mailto:vivomultimedia@gmail.com" className="mx-auto mt-10 block w-fit vivo-button vivo-button-blue px-12 py-3 text-center text-[11px] uppercase tracking-[0.16em] text-white md:ml-auto md:mr-0">
                Trabajemos juntos
              </a>
              </RevealPair>
            </div>
          </div>
        </div>
      </section>

      <Footer onNav={scrollToSection} onLogoClick={onLogoClick} />
        </>
      )}
    </section>
  );
}

function HomeIntroText({ navReady, homeScrollY }) {
  const y = useTransform(homeScrollY, [0, 520], [0, -165]);
  const opacity = useTransform(homeScrollY, [0, 360, 520], [1, 0.55, 0]);

  return (
    <motion.div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      initial={false}
      animate={{ opacity: navReady ? [0, 0, 1] : 0 }}
      transition={{ duration: 1.7, times: [0, 0.72, 1], ease: [0.33, 0, 0.2, 1] }}
    >
      <motion.div className="absolute inset-0" style={{ y, opacity }}>
        <div
          className="absolute left-[4.1vw] top-1/2 -translate-y-1/2 text-white"
          style={{ fontFamily: '"Inter", sans-serif' }}
        >
          <div className="mb-[2.3vh] text-[11px] font-light leading-none tracking-[-0.04em] opacity-95">born</div>

          <h1 className="font-light uppercase leading-[0.92] tracking-[0.12em] text-[clamp(38px,4.7vw,72px)]">
            <span className="block">AGENCIA</span>
            <span className="block">MULTIMEDIAL</span>
          </h1>

          <motion.div
            className="mt-[2.3vh] h-px w-[min(21vw,340px)] origin-left bg-white/90"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: navReady ? 1 : 0 }}
            transition={{ duration: 1.15, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
          />

          <p className="mt-[2.2vh] max-w-[340px] text-[clamp(14px,1.28vw,19px)] font-light leading-[1.08] tracking-[-0.06em] text-white/95">
            Nos movemos fuera,<br />
            por lo que nos mueve dentro.
          </p>

          <div className="mt-[3.4vh] text-[10px] font-light leading-none tracking-[-0.04em] opacity-95">content</div>
        </div>

        <div className="absolute left-[49.2vw] top-[calc(50%-19.8vh)] text-[11px] font-light leading-none tracking-[-0.04em] text-white/95">in</div>
        <div className="absolute right-[4.2vw] top-[calc(50%-19.8vh)] text-[11px] font-light leading-none tracking-[-0.04em] text-white/95">2026</div>
        <div className="absolute left-[49.2vw] top-[calc(50%+14.9vh)] text-[11px] font-light leading-none tracking-[-0.04em] text-white/95">in</div>
        <div className="absolute right-[4.2vw] top-[calc(50%+14.9vh)] text-[11px] font-light leading-none tracking-[-0.04em] text-white/95">movement</div>
      </motion.div>
    </motion.div>
  );
}

function ThermalHero({ bg, videoSrc, onEnded, onTimeUpdate }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        key={videoSrc}
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
        onTimeUpdate={(event) => onTimeUpdate?.(event.currentTarget.currentTime)}
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
    </div>
  );
}

function Nav({ onNav, activePage, onLogoClick, navReady }) {
  return (
    <motion.nav
      initial={false}
      animate={{ y: navReady ? [ -46, -46, 0 ] : -46, opacity: navReady ? [0, 0, 1] : 0 }}
      transition={{ duration: 1.7, times: [0, 0.72, 1], ease: [0.33, 0, 0.2, 1] }}
      className="fixed left-0 top-0 z-[80] flex h-11 w-full items-center border-b border-white/10 bg-white/5 backdrop-blur-xl supports-[backdrop-filter]:bg-white/5 px-4 md:px-10 text-[10px] uppercase tracking-[0.32em] text-zinc-300 shadow-[0_8px_32px_rgba(0,0,0,0.25)]"
      style={{ fontFamily: '"Inter", sans-serif' }}
    >
      <button type="button" style={{ cursor: 'pointer' }} onClick={onLogoClick} className="mr-3 md:mr-20 flex w-10 md:w-16 shrink-0 items-center transition hover:opacity-75" aria-label="Volver al inicio VIVO">
        <svg viewBox="0 0 1384.19 579.97" className="h-5 w-auto text-white" aria-hidden="true">
          <LogoPaths />
        </svg>
      </button>
      <div className="flex w-full justify-around gap-2 md:justify-center md:gap-24" style={{ fontFamily: '"Inter", sans-serif', fontWeight: 300 }}>
        <button type="button" style={{ cursor: 'pointer' }} onClick={() => onNav?.("home")} className={`origin-center text-center font-light uppercase tracking-[0.16em] transition hover:text-white ${activePage === "home" ? "text-white underline underline-offset-[9px]" : ""}`}>INICIO</button>
        <button type="button" style={{ cursor: 'pointer' }} onClick={() => onNav?.("about")} className={`origin-center text-center font-light uppercase tracking-[0.16em] transition hover:text-white ${activePage === "about" ? "text-white underline underline-offset-[9px]" : ""}`}>VIVO</button>
        <button type="button" style={{ cursor: 'pointer' }} onClick={() => onNav?.("portfolio")} className={`origin-center text-center font-light uppercase tracking-[0.16em] transition hover:text-white ${activePage === "portfolio" ? "text-white underline underline-offset-[9px]" : ""}`}>PORTFOLIO</button>
        <button type="button" style={{ cursor: 'pointer' }} onClick={() => onNav?.("contact")} className="origin-center text-center font-light uppercase tracking-[0.16em] transition hover:text-white">CONTACTO</button>
      </div>
    </motion.nav>
  );
}

function OrbitTiles() {
  const tiles = [
    "linear-gradient(135deg,#ffd9c7,#ff9abc)",
    "linear-gradient(135deg,#55d8df,#00c56f)",
    "linear-gradient(135deg,#f3f3f3,#55565c)",
    "linear-gradient(135deg,#5cc9ff,#f7c79b)",
    "linear-gradient(135deg,#16499f,#007b72)",
    "linear-gradient(135deg,#ff2b00,#ff5b00)",
    "linear-gradient(135deg,#d8ffd0,#fff199)",
    "linear-gradient(135deg,#0c6fff,#44d4ff)",
    "linear-gradient(135deg,#2d2e37,#08080c)",
    "linear-gradient(135deg,#e34a12,#1a0200)",
    "linear-gradient(135deg,#ffc8d6,#ff9ab3)",
    "linear-gradient(135deg,#39d6ff,#168bff)",
  ];

  return (
    <div className="pointer-events-none absolute left-1/2 top-[70px] z-0 h-[480px] w-[1200px] -translate-x-1/2 overflow-hidden"
      style={{
        WebkitMaskImage:
          "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.08) 8%, rgba(0,0,0,.45) 14%, rgba(0,0,0,.8) 20%, black 28%, black 72%, rgba(0,0,0,.8) 80%, rgba(0,0,0,.45) 86%, rgba(0,0,0,.08) 92%, transparent 100%)",
        maskImage:
          "linear-gradient(90deg, transparent 0%, rgba(0,0,0,.08) 8%, rgba(0,0,0,.45) 14%, rgba(0,0,0,.8) 20%, black 28%, black 72%, rgba(0,0,0,.8) 80%, rgba(0,0,0,.45) 86%, rgba(0,0,0,.08) 92%, transparent 100%)",
      }}
    >
      {tiles.map((bg, i) => (
        <OrbitTile key={i} index={i} total={tiles.length} bg={bg} glowColor={[
          '255,158,188', '0,208,150', '205,205,210', '87,202,255',
          '0,124,166', '255,73,0', '225,239,142', '18,129,255',
          '120,125,145', '236,72,20', '255,163,192', '48,199,255',
        ][i]} />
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
    const rx = 520;
    const ry = 270;
    const centerX = 600;
    const centerY = 400;
    const start = 205;
    const end = -25;
    const range = start - end;
    const speed = 0.012;
    const raw = start - ((index / total) * range + time * speed) % range;
    const angle = raw < end ? raw + range : raw;
    const rad = (angle * Math.PI) / 180;

    const nextX = centerX + Math.cos(rad) * rx;
    const nextY = centerY - Math.sin(rad) * ry;

    const leftFade = Math.max(0, Math.min(1, (start - angle) / 42));
    const rightFade = Math.max(0, Math.min(1, (angle - end) / 42));
    const edgeFade = Math.min(1, leftFade, rightFade);

    x.set(nextX);
    y.set(nextY);
    rotate.set(angle - 90);
    opacity.set(edgeFade);
    const centerStrength = Math.max(0, 1 - Math.abs(nextX - centerX) / rx);
    glow.set(`0 0 ${14 + centerStrength * 35}px ${8 + centerStrength * 8}px rgba(${glowColor},${0.12 + centerStrength * 0.42})`);
  });

  return (
    <motion.div
      className="absolute h-[58px] w-[58px] rounded-full border border-white/20"
      style={{
        background: bg,
        x,
        y,
        rotate,
        opacity,
        boxShadow: glow,
        translateX: "-50%",
        translateY: "-50%",
      }}
    />
  );
}

function CityGrid() {
  return (
    <div className="grid h-full w-full grid-cols-14 gap-2 p-8">
      {Array.from({ length: 120 }).map((_, i) => (
        <div key={i} className="h-10 border border-black/35 bg-white/25 shadow-[0_0_18px_rgba(255,0,0,.35)]" style={{ opacity: i % 7 === 0 ? 0.9 : 0.45 }} />
      ))}
    </div>
  );
}

function AboutSection() {
  return (
    <div className="grid min-h-[calc(100vh-44px)] grid-cols-1 md:grid-cols-2">
      <div className="flex flex-col justify-center bg-black px-8 py-16 md:px-10 lg:px-16">
        <div className="max-w-[520px]">
          <h1 className="text-[clamp(36px,3.4vw,54px)] font-light uppercase leading-[1.06] tracking-[0.04em] text-white">
            Sobre nosotros
          </h1>
          <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-white">¿Qué hacemos?</p>

          <p className="mt-12 max-w-[430px] text-base leading-[1.45] text-white">
            Creamos contenido que vibra.<br />
            Historias que se mueven.<br />
            Ideas que se convierten en imagen, sonido y acción.
          </p>

        </div>
      </div>

      <div className="group relative min-h-[420px] overflow-hidden bg-zinc-950 text-white md:min-h-0">
        <video src="/videos/web/manifesto.mp4" controls preload="metadata" playsInline className="h-full min-h-[420px] w-full object-cover" aria-label="Manifiesto de VIVO" />
      </div>
    </div>
  );
}

const threeDCategory = "3D Production";
const threeDProjects = {
  "3d-avion": { title: "Avión", mediaSrc: "/portfolio/Avion_360.gif", thumbnail: "/portfolio/thumbs/Avion-cover.webp", modelSrc: "/portfolio/models/avion.glb", modelDirection: [0.9356015,0.1871203,0.2993925] },
  "3d-guitarra": { title: "Guitarra eléctrica", mediaSrc: "/portfolio/Guitarra_360.gif", thumbnail: "/portfolio/thumbs/Guitarra-cover.webp", modelSrc: "/portfolio/models/guitarra.glb", modelDirection: [0.9356015,0.1871203,0.2993925] },
  "3d-pistola": { title: "Pistola futurista", mediaSrc: "/portfolio/Pistola_Futurista_360.gif", thumbnail: "/portfolio/thumbs/Pistola_Futurista-cover.webp", modelSrc: "/portfolio/models/pistola-futurista.glb", modelDirection: [0.9356015,0.1871203,0.2993924] },
  "3d-ruinas": { title: "Ruinas", mediaSrc: "/portfolio/Ruinas_360.gif", thumbnail: "/portfolio/thumbs/Ruinas-cover.webp", modelSrc: "/portfolio/models/ruinas-instanciadas.glb", modelDirection: [0.942851,0.1414277,0.3017123] },
  "3d-trono": { title: "Trono", mediaSrc: "/portfolio/Trono_360.gif", thumbnail: "/portfolio/thumbs/Trono-cover.webp", modelSrc: "/portfolio/models/trono.glb", modelDirection: [0.9356015,0.1871203,0.2993925] },
};
const threeDProjectIds = Object.keys(threeDProjects);

function PortfolioSection() {
  const reduceMotion = useReducedMotion();
  const categories = ["Graphic desing and campaigns", threeDCategory, "Websites", "Motion Graphic", "Todos"];
  const [activeCategory, setActiveCategory] = useState("Todos");
  const [hoveredProject, setHoveredProject] = useState(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [activeVideo, setActiveVideo] = useState(null);
  const [activeDocument, setActiveDocument] = useState(null);
  const [activeWebsiteCase, setActiveWebsiteCase] = useState(null);
  const [activeProjectCase, setActiveProjectCase] = useState(null);

  const projectsByCategory = {
    "Graphic desing and campaigns": [
      "graphic-lla",
      "graphic-cams",
      "graphic-minu",
      "graphic-amorinda",
      "graphic-lolla",
      "graphic-tu-amor-llega",
      "graphic-campana-esi",
      "graphic-socialmedia-lla",
    ],
    [threeDCategory]: threeDProjectIds,
    Websites: ["web-minu", "web-coalicion"],
    "Motion Graphic": [
      "motion-hotwheels",
      "motion-xbox-gamepass",
      "motion-ba-massa",
      "motion-intro-zoom",
      "motion-mcdonalds",
      "motion-minuba",
      "motion-modulo-0",
      "motion-froot-loops",
      "motion-nike",
    ],
  };

  const motionProjects = {
    "graphic-socialmedia-lla": { title: "Social Media La Casa de las Alianzas", src: "/videos/socialmedia_normal_lla.mp4", videos: [
      { title: "Social Media · La Casa de las Alianzas", src: "/videos/socialmedia_normal_lla.mp4" },
      { title: "Social Media · San Valentín", src: "/videos/socialmedia_sanvalentinb.mp4" },
    ] },
    "graphic-campana-esi": { title: "Campaña ESI", src: "/videos/COMP_01_QUIP_LOGO.mp4", videos: [
      { title: "Quip · Logo", src: "/videos/COMP_01_QUIP_LOGO.mp4" },
      { title: "Grilla · Campaña ESI", src: "/videos/COMP_02_GRILLA_CAMPANA_ESI.mp4" },
      { title: "Afiches · Campaña ESI", src: "/videos/COMP_03_AFICHES_CAMPANA_ESI.mp4" },
    ] },
    "graphic-tu-amor-llega": { title: "Tu Amor Llega", src: "/videos/motion-tu-amor-llega.mp4" },
    "motion-hotwheels": { title: "Hot Wheels", src: "/videos/motion-hotwheels.mp4" },
    "motion-xbox-gamepass": { title: "Xbox Game Pass", src: "/videos/motion-xbox-gamepass.mp4" },
    "motion-ba-massa": { title: "BA Animación 3D", src: "/videos/motion-ba-massa.mp4" },
    "motion-intro-zoom": { title: "Intro Haciendo Zoom", src: "/videos/motion-intro-zoom.mp4" },
    "motion-mcdonalds": { title: "McDonald's", src: "/videos/motion-mcdonalds.mp4" },
    "motion-minuba": { title: "Minuba", src: "/videos/motion-minuba.mp4" },
    "motion-modulo-0": { title: "Módulo 0", src: "/videos/motion-modulo-0.mp4" },
    "motion-froot-loops": { title: "Froot Loops", src: "/videos/motion-froot-loops.mp4" },
    "motion-nike": { title: "Nike", src: "/videos/motion-nike.mp4" },
  };

  const graphicProjects = {
    "graphic-lla": { title: "Manual de Comunicación y Diseño LLA", src: "/portfolio-docs/manual-lla.pdf", thumbnail: "/portfolio/thumbs/manual-lla.webp" },
    "graphic-cams": { title: "Manual de Marca CAMS", src: "/portfolio-docs/manual-cams.pdf", thumbnail: "/portfolio/thumbs/manual-cams.webp" },
    "graphic-minu": { title: "Manual Social Media MiNU 2026", src: "/portfolio-docs/manual-minu-2026.pdf", thumbnail: "/portfolio/thumbs/manual-minu-2026.webp" },
    "graphic-amorinda": { title: "Rebrand Amorinda 2026", src: "/portfolio-docs/rebrand-amorinda-2026.pdf", thumbnail: "/portfolio/thumbs/rebrand-amorinda-2026.webp" },
    "graphic-lolla": { title: "Manual Lolla 2026", src: "/portfolio-docs/manual-lolla-2026.pdf", thumbnail: "/portfolio/thumbs/manual-lolla-2026.webp" },
  };

  const websiteProjects = {
    "web-minu": { id: "web-minu", title: "MiNU", eyebrow: "Sitio institucional", description: "Sitio institucional para MiNU, una asociación civil juvenil que desarrolla programas de participación, derechos y movilidad segura.", context: "La web organiza la identidad y las distintas áreas de trabajo de MiNU: quiénes somos, programas, multimedia, sumate, contacto y noticias.", decisions: "La presentación prioriza una navegación institucional clara y una lectura por áreas, para que cada visitante pueda reconocer rápidamente la misión, las propuestas y las formas de participar.", participation: "Diseño integral del sitio y programación en WordPress.", url: "https://minu.org/" },
    "web-coalicion": { id: "web-coalicion", title: "Coalición Argentina de Movilidad Segura", eyebrow: "Sitio institucional", description: "Sitio institucional para una iniciativa colaborativa de movilidad segura impulsada por MiNU.", context: "La web reúne la presentación de la Coalición, sus campañas, recursos, noticias, velocidades máximas seguras y vías de contacto.", decisions: "La estructura pone en primer plano la acción colectiva y facilita el acceso a recursos y campañas, manteniendo separada la identidad de la Coalición respecto del sitio de MiNU.", participation: "Diseño integral del sitio y programación en WordPress.", url: "https://coaliciondemovilidadsegura.ar/" },
  };

  const genericCase = (project, media = {}) => ({
    id: project,
    title: project.replace(/^(graphic|gd|art|3d|motion)-/, "").replace(/-/g, " "),
    eyebrow: activeCategory === "Todos" ? "Proyecto VIVO" : activeCategory,
    ...media,
  });

  const getThreeDCase = (id) => genericCase(id, {
    ...threeDProjects[id],
    eyebrow: threeDCategory,
    mediaType: "gif",
  });

  const activeProjects =
    activeCategory === "Todos"
      ? Object.values(projectsByCategory).flat()
      : projectsByCategory[activeCategory] ?? [];

  const pages = [];
  for (let i = 0; i < activeProjects.length; i += 5) {
    pages.push(activeProjects.slice(i, i + 5));
  }

  const hasMultiplePages = pages.length > 1;

  const selectCategory = (category) => {
    setActiveCategory(category);
    setActiveSlide(0);
    setHoveredProject(null);
  };

  const goToSlide = (direction) => {
    if (!hasMultiplePages) return;

    setActiveSlide((current) => {
      if (direction === "next") return (current + 1) % pages.length;
      return (current - 1 + pages.length) % pages.length;
    });
  };

  if (activeWebsiteCase) {
    const websiteKeys = Object.keys(websiteProjects);
    const currentIndex = websiteKeys.indexOf(activeWebsiteCase.id);
    return <WebsiteCaseView project={activeWebsiteCase} previous={websiteProjects[websiteKeys[(currentIndex - 1 + websiteKeys.length) % websiteKeys.length]]} next={websiteProjects[websiteKeys[(currentIndex + 1) % websiteKeys.length]]} onBack={() => setActiveWebsiteCase(null)} onNavigate={setActiveWebsiteCase} />;
  }

  if (activeProjectCase) {
    if (activeProjectCase.mediaType === "gif") {
      const index = threeDProjectIds.indexOf(activeProjectCase.id);
      const count = threeDProjectIds.length;
      return (
        <WebsiteCaseView
          project={activeProjectCase}
          previous={getThreeDCase(threeDProjectIds[(index - 1 + count) % count])}
          next={getThreeDCase(threeDProjectIds[(index + 1) % count])}
          onBack={() => {
            const id = activeProjectCase.id;
            setActiveProjectCase(null);
            requestAnimationFrame(() => document.querySelector(`[data-portfolio-project="${id}"]`)?.focus({ preventScroll: true }));
          }}
          onNavigate={setActiveProjectCase}
        />
      );
    }
    return <WebsiteCaseView project={activeProjectCase} previous={activeProjectCase} next={activeProjectCase} onBack={() => setActiveProjectCase(null)} onNavigate={setActiveProjectCase} />;
  }

  return (
    <div className="mx-auto max-w-[1540px]">
      <h2 className="text-[clamp(44px,4.8vw,72px)] font-light uppercase tracking-[0.08em] text-white">Portfolio</h2>

      <div className="mx-auto mt-10 flex max-w-[1180px] flex-wrap items-center justify-between gap-x-6 gap-y-4 border-b border-zinc-400/70 pb-2 text-[13px] uppercase tracking-[0.08em] text-zinc-500">
        {categories.map((category) => (
          <button
            key={category}
            type="button" style={{ cursor: 'pointer' }}
            onClick={() => selectCategory(category)}
            className={`transition hover:text-[#ff6a00] ${activeCategory === category ? "text-[#ff6a00]" : ""}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="relative mt-16 flex items-center justify-center">
        {hasMultiplePages && (
          <button
            type="button" style={{ cursor: 'pointer' }}
            aria-label="Anterior"
            onClick={() => goToSlide("prev")}
            className="absolute -left-2 z-10 text-7xl font-thin leading-none text-white transition hover:scale-110 hover:text-zinc-200 md:-left-8"
          >
            ‹
          </button>
        )}

        <div className="w-[92vw] max-w-[1500px] overflow-hidden py-5 -my-5">
          <motion.div
            key={activeCategory}
            className="flex"
            initial={false}
            animate={{ x: `-${activeSlide * 100}%` }}
            transition={{ type: "spring", stiffness: 90, damping: 22 }}
          >
            {pages.map((page, pageIndex) => {
              const hasThreeD = page.some((id) => threeDProjects[id]);
              return (
                <div
                  key={pageIndex}
                  className={`flex w-full min-w-full flex-none justify-center gap-5 ${hasThreeD ? "flex-wrap self-start px-6 lg:px-[5vw]" : "px-[clamp(96px,8vw,150px)]"}`}
                  inert={pageIndex !== activeSlide}
                  style={{ contain: "layout paint style" }}
                >
                  {page.map((project, cardIndex) => {
                    const isHovered = hoveredProject === project;
                    const videoProject = motionProjects[project];
                    const graphicProject = graphicProjects[project];
                    const websiteProject = websiteProjects[project];
                    const threeDProject = threeDProjects[project];
                    return (
                      <motion.button
                        key={project}
                        data-portfolio-project={project}
                        type="button"
                        onMouseEnter={() => setHoveredProject(project)}
                        onMouseLeave={() => setHoveredProject(null)}
                        onClick={() => {
                          if (videoProject) setActiveProjectCase(genericCase(project, { title: videoProject.title, mediaType: "video", mediaSrc: videoProject.src, videos: videoProject.videos }));
                          if (graphicProject) setActiveProjectCase(genericCase(project, { title: graphicProject.title, mediaType: "pdf", mediaSrc: graphicProject.src, thumbnail: graphicProject.thumbnail }));
                          if (websiteProject) setActiveWebsiteCase(websiteProject);
                          if (threeDProject) setActiveProjectCase(getThreeDCase(project));
                        }}
                        initial={reduceMotion || pageIndex !== 0 ? false : {
                          opacity: 0,
                          y: 16,
                          width: hasThreeD ? "clamp(108px,11.5vw,200px)" : "clamp(135px,11.5vw,200px)",
                        }}
                        animate={{
                          opacity: 1,
                          y: 0,
                          width: hasThreeD
                            ? isHovered ? "clamp(108px,18vw,350px)" : "clamp(108px,11.5vw,200px)"
                            : isHovered ? "clamp(260px,19vw,350px)" : "clamp(135px,11.5vw,200px)",
                        }}
                        transition={{
                          width: { type: "spring", stiffness: 180, damping: 24 },
                          opacity: { duration: reduceMotion ? 0 : 0.24, delay: reduceMotion || pageIndex !== 0 ? 0 : cardIndex * 0.045 },
                          y: { duration: reduceMotion ? 0 : 0.24, delay: reduceMotion || pageIndex !== 0 ? 0 : cardIndex * 0.045, ease: "easeOut" },
                        }}
                        style={{ cursor: "pointer" }}
                        className="group relative h-[clamp(185px,15.8vw,285px)] flex-none overflow-hidden rounded-lg bg-gradient-to-br from-[#ff3b00] via-[#ff6a00] to-[#ff8c1a] transition-colors hover:brightness-110"
                        aria-label={videoProject ? `Reproducir ${videoProject.title}` : graphicProject ? `Abrir ${graphicProject.title}` : websiteProject ? `Abrir caso ${websiteProject.title}` : `Abrir proyecto ${threeDProject?.title ?? project}`}
                      >
                        {threeDProject ? (
                          <img src={threeDProject.thumbnail} alt="" loading={pageIndex === activeSlide ? "eager" : "lazy"} decoding="async" className="h-full w-full bg-zinc-950 object-contain" />
                        ) : videoProject ? (
                          <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_72%_24%,rgba(255,106,0,.95),transparent_30%),linear-gradient(135deg,#111827,#050505_70%)] p-5 text-left text-white">
                            <span className="text-[10px] uppercase tracking-[0.18em] text-white/60">Motion graphic</span>
                            <span className="max-w-[90%] text-xl font-light leading-tight">{videoProject.title}</span>
                          </div>
                        ) : graphicProject ? (
                          <img src={graphicProject.thumbnail} alt="" loading={pageIndex === activeSlide ? "eager" : "lazy"} decoding="async" className="h-full w-full object-cover" />
                        ) : websiteProject ? (
                          <div className="flex h-full w-full flex-col justify-between bg-[radial-gradient(circle_at_70%_20%,rgba(255,106,0,.9),transparent_34%),linear-gradient(135deg,#10131d,#050505_70%)] p-5 text-left text-white">
                            <span className="text-[10px] uppercase tracking-[0.18em] text-white/65">Website case</span>
                            <span className="max-w-[90%] text-xl font-light leading-tight">{websiteProject.title}</span>
                          </div>
                        ) : null}
                        <span className={`pointer-events-none absolute inset-x-0 bottom-0 bg-black/65 px-3 py-2 text-left text-[10px] uppercase tracking-[0.12em] text-white transition ${threeDProject ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                          {threeDProject?.title ?? videoProject?.title ?? graphicProject?.title ?? websiteProject?.title ?? project}
                        </span>
                      </motion.button>
                    );
                  })}
                </div>
              );
            })}
          </motion.div>
        </div>

        {hasMultiplePages && (
          <button
            type="button" style={{ cursor: 'pointer' }}
            aria-label="Siguiente"
            onClick={() => goToSlide("next")}
            className="absolute -right-2 z-10 text-7xl font-thin leading-none text-white transition hover:scale-110 hover:text-zinc-200 md:-right-8"
          >
            ›
          </button>
        )}
      </div>

      <div className="mt-16 flex justify-center gap-3">
        {pages.map((_, index) => (
          <button
            key={index}
            type="button" style={{ cursor: 'pointer' }}
            aria-label={`Página ${index + 1}`}
            onClick={() => setActiveSlide(index)}
            className={`${activeSlide === index ? "h-4 w-4 bg-white" : "h-3 w-3 border border-white"} rounded-full transition hover:scale-110`}
          />
        ))}
      </div>

      {(activeVideo || activeDocument) && (
        <div
          className="fixed inset-0 z-[120] flex items-center justify-center bg-black/85 p-6 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeVideo?.title ?? activeDocument?.title}
          onClick={() => { setActiveVideo(null); setActiveDocument(null); }}
        >
          <div className="relative w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <button
              type="button"
              aria-label="Cerrar video"
              onClick={() => { setActiveVideo(null); setActiveDocument(null); }}
              className="absolute -right-2 -top-12 text-3xl font-light text-white transition hover:text-zinc-300"
            >
              ×
            </button>
            <p className="mb-4 text-sm uppercase tracking-[0.18em] text-white">{activeVideo?.title ?? activeDocument?.title}</p>
            {activeVideo ? (
              <video
                key={activeVideo.src}
                src={activeVideo.src}
                controls
                autoPlay
                playsInline
                className="max-h-[78vh] w-full rounded-lg bg-black shadow-2xl"
              />
            ) : (
              <iframe
                title={activeDocument.title}
                src={activeDocument.src}
                className="h-[78vh] w-full rounded-lg bg-white shadow-2xl"
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function WebsiteCaseView({ project, previous, next, onBack, onNavigate }) {
  const isThreeD = project.mediaType === "gif";
  const backButton = useRef(null);
  useEffect(() => {
    if (isThreeD) {
      backButton.current?.scrollIntoView({ block: "start" });
      backButton.current?.focus({ preventScroll: true });
    }
  }, [isThreeD, project.id]);

  return (
    <article className="mx-auto max-w-[1380px] text-white">
      <button ref={backButton} type="button" onClick={onBack} className="mb-10 scroll-mt-24 text-xs uppercase tracking-[0.18em] text-zinc-400 transition hover:text-white">← Volver al portfolio</button>
      <div className="grid gap-10 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
        <div className="min-h-[360px] overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_70%_30%,rgba(255,106,0,.95),transparent_28%),linear-gradient(135deg,#111827,#030303_72%)] p-8 md:min-h-[520px] md:p-14">
          <div className="flex h-full flex-col justify-between">
            <span className="text-xs uppercase tracking-[0.22em] text-white/65">{project.eyebrow}</span>
            <div><p className="mb-4 text-sm uppercase tracking-[0.2em] text-white/60">{isThreeD ? "Vista 360°" : "Vista del sitio publicado"}</p><h1 className="max-w-3xl text-[clamp(42px,6vw,92px)] font-light leading-[.92]">{project.title}</h1></div>
          </div>
        </div>
        <div>
          <p className="mb-5 text-xs uppercase tracking-[0.2em] text-[#ff6a00]">{isThreeD ? threeDCategory : "Website"}</p>
          {project.description && <p className="text-xl leading-relaxed text-zinc-200">{project.description}</p>}
          {project.url && <a href={project.url} target="_blank" rel="noreferrer" className="vivo-button mt-8 inline-flex" style={{"--button-color":"#ff6a00"}}>Visitar sitio ↗</a>}
        </div>
      </div>
      {(project.context || project.decisions) && <div className="mt-20 grid gap-12 md:grid-cols-2">
        {project.context && <section><h2 className="mb-4 text-2xl font-light uppercase tracking-[0.12em]">Contexto</h2><p className="leading-relaxed text-zinc-300">{project.context}</p></section>}
        {project.decisions && <section><h2 className="mb-4 text-2xl font-light uppercase tracking-[0.12em]">Decisiones de diseño</h2><p className="leading-relaxed text-zinc-300">{project.decisions}</p></section>}
      </div>}
      {project.mediaSrc && <section className="mt-20"><h2 className="mb-8 text-2xl font-light uppercase tracking-[0.12em]">Material del proyecto</h2>{isThreeD ? <Project3DMedia key={project.id} project={project} /> : project.mediaType === "video" ? <PortfolioVideo key={project.mediaSrc} src={project.mediaSrc} title={project.title} /> : project.mediaType === "pdf" ? <iframe title={project.title} src={project.mediaSrc} className="h-[70vh] w-full rounded-xl bg-white" /> : null}</section>}
      {project.videos?.slice(1).map((video) => <section key={video.src} className="mt-12"><h3 className="mb-5 text-xl font-light">{video.title}</h3><PortfolioVideo src={video.src} title={video.title} /></section>)}
      {project.participation && <section className="mt-20 border-t border-white/15 pt-8"><h2 className="mb-4 text-2xl font-light uppercase tracking-[0.12em]">Mi participación</h2><p className="text-zinc-300">{project.participation}</p></section>}
      <div className="mt-20 flex flex-wrap justify-between gap-5 border-t border-white/15 pt-8"><button type="button" onClick={() => onNavigate(previous)} className="text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-white">← {previous.title}</button><button type="button" onClick={() => onNavigate(next)} className="text-xs uppercase tracking-[0.18em] text-zinc-400 hover:text-white">{next.title} →</button></div>
    </article>
  );
}

function SocialIcon({ type }) {
  const common = "h-4 w-4 fill-current stroke-none";

  if (type === "instagram") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M7.7 2h8.6C19.5 2 22 4.5 22 7.7v8.6c0 3.2-2.5 5.7-5.7 5.7H7.7C4.5 22 2 19.5 2 16.3V7.7C2 4.5 4.5 2 7.7 2Zm0 2C5.6 4 4 5.6 4 7.7v8.6C4 18.4 5.6 20 7.7 20h8.6c2.1 0 3.7-1.6 3.7-3.7V7.7C20 5.6 18.4 4 16.3 4H7.7Zm4.3 3.2A4.8 4.8 0 1 1 12 16.8 4.8 4.8 0 0 1 12 7.2Zm0 2A2.8 2.8 0 1 0 12 14.8 2.8 2.8 0 0 0 12 9.2Zm5-2.25a1.15 1.15 0 1 1-1.15 1.15A1.15 1.15 0 0 1 17 6.95Z" />
      </svg>
    );
  }

  if (type === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9h4v12H3V9Zm6.2 0H13v1.65h.05c.53-.95 1.82-1.95 3.75-1.95 4 0 4.75 2.63 4.75 6.05V21h-4v-5.55c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.13 1.45-2.13 2.93V21h-4V9Z" />
      </svg>
    );
  }

  if (type === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
        <path d="M16.6 3c.45 2.62 1.92 4.18 4.4 4.35v3.5a8.1 8.1 0 0 1-4.35-1.35v5.95A5.55 5.55 0 1 1 11.1 9.9c.35 0 .7.03 1.03.1v3.65a2.1 2.1 0 1 0 1.42 2V3h3.05Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden="true">
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.55 3.6 12 3.6 12 3.6s-7.55 0-9.4.5A3 3 0 0 0 .5 6.2 31.4 31.4 0 0 0 0 12a31.4 31.4 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.85.5 9.4.5 9.4.5s7.55 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.4 31.4 0 0 0 24 12a31.4 31.4 0 0 0-.5-5.8ZM9.55 15.55v-7.1L15.8 12l-6.25 3.55Z" />
    </svg>
  );
}

function Footer({ onNav, onLogoClick }) {
  const socialLinks = [
    { label: "Instagram", href: "https://www.instagram.com/", icon: "instagram" },
    { label: "LinkedIn", href: "https://www.linkedin.com/", icon: "linkedin" },
    { label: "TikTok", href: "https://www.tiktok.com/", icon: "tiktok" },
    { label: "YouTube", href: "https://www.youtube.com/", icon: "youtube" },
  ];

  const footerNav = [
    { label: "Inicio", action: () => onNav?.("home"), items: ["VIVO"] },
    { label: "VIVO", action: () => onNav?.("about"), items: ["Conocenos"] },
    { label: "Portfolio", action: () => onNav?.("portfolio"), items: ["Graphic desing and campaigns", "Producción 3D", "Web", "Motion graphics"] },
    { label: "Contacto", action: () => onNav?.("contact"), items: ["+54 11 3455 4327", "vivomultimedia@gmail.com"] },
  ];

  return (
    <footer className="relative z-50 border-t border-white bg-black px-8 py-10 text-center text-zinc-400">
      <h3 className="text-sm font-bold uppercase tracking-wide text-white">¡Seguinos en nuestras redes!</h3>

      <div className="mx-auto mt-5 flex w-fit gap-4">
        {socialLinks.map((social) => (
          <a style={{ cursor: 'pointer' }}             key={social.label}
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-sky-300/70 bg-sky-400 text-white transition hover:scale-110 hover:brightness-125"
          >
            <SocialIcon type={social.icon} />
          </a>
        ))}
      </div>

      <div className="mx-auto mt-8 grid max-w-4xl grid-cols-1 gap-8 border-y border-zinc-700 py-8 text-left text-xs sm:grid-cols-5">
        <button type="button" style={{ cursor: 'pointer' }} onClick={onLogoClick} className="flex items-start text-white transition hover:opacity-75" aria-label="Volver al inicio VIVO">
          <svg viewBox="0 0 1384.19 579.97" className="h-8 w-auto text-white" aria-hidden="true">
            <LogoPaths />
          </svg>
        </button>

        {footerNav.map((col) => (
          <div key={col.label}>
            <button type="button" style={{ cursor: 'pointer' }} onClick={col.action} className="font-bold text-white transition hover:text-sky-300">
              {col.label}
            </button>
            <div className="mt-3 space-y-2 text-zinc-400">
              {col.items.map((item) => (
                <button
                  key={item}
                  type="button" style={{ cursor: 'pointer' }}
                  onClick={item.includes("@") ? () => { window.location.href = `mailto:${item}`; } : col.action}
                  className="block text-left transition hover:text-white"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[10px]">© 2026 VIVO | Derechos Reservados</p>
    </footer>
  );
}

