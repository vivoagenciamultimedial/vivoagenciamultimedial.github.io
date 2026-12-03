import { useEffect, useState } from "react";

// Tamaño de la ventana en píxeles. Se usa para coordenadas SVG, no para layout CSS.
export default function useViewportSize(initial = { width: 1920, height: 1080 }) {
  const [viewport, setViewport] = useState(initial);

  useEffect(() => {
    const update = () => setViewport({ width: window.innerWidth, height: window.innerHeight });
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return viewport;
}
