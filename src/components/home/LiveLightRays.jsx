import React, { useEffect, useRef } from "react";

// Rayos de luz que salen de las letras, generados en canvas a partir del video.
// Todo el dibujo trabaja en píxeles de canvas (coordenadas internas, no layout CSS).
export default function LiveLightRays({ videoRef, text, width }) {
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
      s.font = "300 96px Inter, sans-serif"; s.textAlign = "center";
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
      // Punto de fuga central fijo: la luz irradia a través de las letras.
      const originX = width / 2;
      const originY = 120;
      for (let step = 40; step > 0; step--) {
        const distance = step / 40;
        const expansion = 1 + distance * 0.38;
        ctx.globalAlpha = 0.065 * (1 - distance) ** 2;
        ctx.drawImage(source, originX * (1 - expansion), originY * (1 - expansion), width * expansion, 240 * expansion);
      }
      ctx.globalAlpha = 1;
      // Desvanece los bordes para que la luz proyectada nunca muestre sus límites.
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
