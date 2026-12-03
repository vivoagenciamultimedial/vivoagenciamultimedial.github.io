import React, { useEffect, useRef } from "react";

const MAX_PIXEL_RATIO = 1.5;

// Dibuja en un canvas el cuadro actual de un <video> que vive en otro lado.
// Así toda la web usa UN solo video (una descarga y un decodificador) aunque se vea en
// la intro del logo sin descargar otra copia. Al deshabilitarlo se cancela su bucle.
// Imita `object-fit: cover`. Sólo dibuja cuando está en pantalla y el video avanzó.
export default function VideoMirror({ sourceRef, className, style, enabled = true }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let frame;
    let visible = false;
    let lastTime = -1;
    let lastVideo = null;
    let lastWidth = 0;
    let lastHeight = 0;

    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });
    observer.observe(canvas);

    const draw = () => {
      frame = requestAnimationFrame(draw);
      const video = sourceRef.current;
      if (!visible || document.hidden || !video || video.readyState < 2 || !video.videoWidth) return;

      // Resolución interna = tamaño en pantalla (con tope de densidad para no gastar de más).
      const ratio = Math.min(window.devicePixelRatio || 1, MAX_PIXEL_RATIO);
      const width = Math.max(1, Math.round(canvas.clientWidth * ratio));
      const height = Math.max(1, Math.round(canvas.clientHeight * ratio));
      const resized = width !== lastWidth || height !== lastHeight;
      if (resized) {
        canvas.width = width;
        canvas.height = height;
        lastWidth = width;
        lastHeight = height;
      }

      // Si el video no avanzó (pausa) no hace falta volver a dibujar.
      if (!resized && video === lastVideo && video.currentTime === lastTime) return;
      lastVideo = video;
      lastTime = video.currentTime;

      const scale = Math.max(width / video.videoWidth, height / video.videoHeight);
      const drawWidth = video.videoWidth * scale;
      const drawHeight = video.videoHeight * scale;
      ctx.drawImage(video, (width - drawWidth) / 2, (height - drawHeight) / 2, drawWidth, drawHeight);
    };

    frame = requestAnimationFrame(draw);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); };
  }, [sourceRef, enabled]);

  return <canvas ref={canvasRef} className={className} style={{ display: "block", ...style }} aria-hidden="true" />;
}
