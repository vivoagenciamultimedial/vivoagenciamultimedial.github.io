import React, { useRef, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { wordEffectQuality } from "../../lib/wordEffectQuality.js";

// Original video-filled lettering and projected light, composited in one ordinary
// canvas. No SVG foreignObject/filter stack (particularly fragile on Safari).
// During scroll, keep the last frame; only its CSS transform moves.
export default function VideoMaskedWord({ children, className, style, width = 840, videoRef, scrollRef }) {
  const canvasRef = useRef(null);
  const reduceMotion = useReducedMotion();
  const word = String(children).toUpperCase();
  useEffect(() => {
    const canvas = canvasRef.current, ctx = canvas.getContext("2d");
    if (!ctx) return;
    const make = (w, h) => {
      const c = document.createElement("canvas"); c.width = w; c.height = h;
      return [c, c.getContext("2d")];
    };
    const [mask, m] = make(width, 240);
    const [base, b] = make(width, 240);
    const [low, l] = make(Math.ceil(width / 2), 120);
    const [soft, s] = make(low.width, low.height);
    let visible = false, timer = 0, disposed = false, painted = false;
    let lastScroll = -Infinity, lastTime = -1, lastVideo = null, due = 0;
    const page = scrollRef.current;
    const stop = () => { clearTimeout(timer); timer = 0; };
    const schedule = (delay = 0) => {
      if (!disposed && visible && !document.hidden && !timer && !(reduceMotion && painted)) {
        due = performance.now() + delay;
        timer = setTimeout(draw, delay);
      }
    };
    function draw() {
      timer = 0;
      if (disposed || !visible || document.hidden) return;
      const remaining = 160 - (performance.now() - lastScroll);
      if (remaining > 0) { schedule(remaining); return; }
      const video = videoRef.current;
      const quality = wordEffectQuality.current();
      if (!video || video.readyState < 2 || !video.videoWidth) { schedule(quality.interval); return; }
      if (painted && video === lastVideo && video.currentTime === lastTime) { schedule(quality.interval); return; }
      const started = performance.now(), late = started - due;
      const lowWidth = Math.ceil(width / quality.divisor), lowHeight = Math.ceil(240 / quality.divisor);
      if (low.width !== lowWidth) {
        low.width = soft.width = lowWidth;
        low.height = soft.height = lowHeight;
      }
      lastVideo = video; lastTime = video.currentTime;
      const scale = Math.max(width / video.videoWidth, 120 / video.videoHeight);
      const vx = (width - video.videoWidth * scale) / 2;
      const vy = 60 + (120 - video.videoHeight * scale) / 2;
      b.clearRect(0, 0, width, 240);
      b.globalCompositeOperation = "source-over";
      b.drawImage(video, vx, vy, video.videoWidth * scale, video.videoHeight * scale);
      b.globalCompositeOperation = "destination-in";
      b.drawImage(mask, 0, 0);
      l.clearRect(0, 0, low.width, low.height);
      l.drawImage(base, 0, 0, low.width, low.height);
      // Additive light already gives dark pixels little contribution. Avoid
      // synchronously reading the video back to the CPU to threshold every pixel.
      s.clearRect(0, 0, soft.width, soft.height);
      // Pre-blur a small surface once. Closely spaced samples make a continuous
      // shaft of light rather than six visible copies of the word.
      s.filter = `blur(${quality.blur}px)`; s.drawImage(low, 0, 0); s.filter = "none";
      ctx.clearRect(0, 0, width, 240);
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.65; ctx.filter = "blur(7px)";
      ctx.drawImage(low, 0, 0, width, 240); ctx.filter = "none";
      for (let step = quality.layers; step > 0; step--) {
        const distance = (step - 0.5) / quality.layers, expansion = 1 + distance * 0.38;
        ctx.globalAlpha = 0.065 * (40 / quality.layers) * (1 - distance) ** 2;
        ctx.drawImage(soft, width / 2 * (1 - expansion), 120 * (1 - expansion), width * expansion, 240 * expansion);
      }
      ctx.globalAlpha = 1; ctx.globalCompositeOperation = "destination-in";
      const fade = ctx.createLinearGradient(0, 0, width, 0);
      fade.addColorStop(0, "transparent"); fade.addColorStop(0.08, "black"); fade.addColorStop(0.92, "black"); fade.addColorStop(1, "transparent");
      ctx.fillStyle = fade; ctx.fillRect(0, 0, width, 240);
      // Crisp text mask over the softly filtered video, as in the original design.
      b.globalCompositeOperation = "source-over"; b.clearRect(0, 0, width, 240);
      b.filter = "blur(9px) contrast(1.04) saturate(1.25) brightness(1.15)";
      b.drawImage(video, vx, vy, video.videoWidth * scale, video.videoHeight * scale); b.filter = "none";
      b.globalCompositeOperation = "destination-in"; b.drawImage(mask, 0, 0);
      ctx.globalCompositeOperation = "source-over"; ctx.globalAlpha = 0.88; ctx.drawImage(base, 0, 0);
      ctx.globalAlpha = 0.16; ctx.fillStyle = "white"; ctx.drawImage(mask, 0, 0); ctx.globalAlpha = 1;
      painted = true;
      wordEffectQuality.report(performance.now() - started, late);
      schedule(wordEffectQuality.current().interval);
    }
    const paintMask = () => {
      if (disposed) return;
      m.clearRect(0, 0, width, 240); m.font = '300 96px "Inter", sans-serif';
      m.textAlign = "center"; m.letterSpacing = "5px"; m.fillStyle = "white";
      m.fillText(word, width / 2, 158); painted = false; schedule();
    };
    paintMask(); document.fonts.ready.then(paintMask);
    const onScroll = () => { lastScroll = performance.now(); stop(); schedule(170); };
    const onVisibility = () => { stop(); schedule(); };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; stop(); schedule(); });
    observer.observe(canvas); page?.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);
    return () => { disposed = true; stop(); observer.disconnect(); page?.removeEventListener("scroll", onScroll); document.removeEventListener("visibilitychange", onVisibility); };
  }, [word, width, videoRef, scrollRef, reduceMotion]);
  return <motion.div className={className} style={{ ...style, x: reduceMotion ? 0 : style?.x, position: "relative", lineHeight: 0, width: width + "px", maxWidth: "100vw", height: "1em", willChange: reduceMotion ? "auto" : "transform" }}>
    <span className="sr-only">{word}</span>
    <canvas ref={canvasRef} width={width} height="240" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-0.5em", transform: "translateX(-50%)", height: "2em", width: "auto", pointerEvents: "none" }} />
  </motion.div>;
}
