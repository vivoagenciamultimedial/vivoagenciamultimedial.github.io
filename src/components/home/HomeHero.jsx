import React, { useEffect } from "react";

// Video de fondo del inicio, oscurecido al 50%. Al terminar pasa al siguiente.
// Se comparte sólo con la intro y se pausa al salir del hero o al ocultar la pestaña.
export default function HomeHero({ videoRef, videoSrc, onEnded, playing }) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const syncPlayback = () => {
      if (!playing || document.hidden) video.pause();
      else video.play().catch(() => {});
    };
    syncPlayback();
    document.addEventListener("visibilitychange", syncPlayback);
    return () => { document.removeEventListener("visibilitychange", syncPlayback); video.pause(); };
  }, [videoRef, videoSrc, playing]);
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        key={videoSrc}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
    </div>
  );
}
