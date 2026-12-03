import React from "react";

// Video de fondo del inicio, oscurecido al 50%. Al terminar pasa al siguiente.
// Es el video MAESTRO de la web: la intro del logo y las palabras con video lo replican
// a través de `videoRef`, así se descarga y decodifica una sola vez.
export default function HomeHero({ videoRef, videoSrc, onEnded }) {
  return (
    <div className="absolute inset-0 overflow-hidden bg-black">
      <video
        key={videoSrc}
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        src={videoSrc}
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={onEnded}
      />
      <div className="absolute inset-0 bg-black/50" aria-hidden="true" />
    </div>
  );
}
