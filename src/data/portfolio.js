// Contenido del portfolio: categorías, proyectos y sus recursos.
// Las rutas son relativas a /public. Los videos se resuelven a YouTube en ./youtubeVideos.js.

export const THREE_D_CATEGORY = "3D Production";
export const ALL_CATEGORY = "Todos";

// Orden de las pestañas del portfolio (el texto se muestra tal cual en la web).
export const categories = ["Graphic desing and campaigns", THREE_D_CATEGORY, "Websites", "Motion Graphic", ALL_CATEGORY];

export const threeDProjects = {
  "3d-avion": { title: "Avión", mediaSrc: "/portfolio/Avion_360.gif", thumbnail: "/portfolio/thumbs/Avion-cover.webp", modelSrc: "/portfolio/models/avion.glb", modelDirection: [0.9356015, 0.1871203, 0.2993925] },
  "3d-guitarra": { title: "Guitarra eléctrica", mediaSrc: "/portfolio/Guitarra_360.gif", thumbnail: "/portfolio/thumbs/Guitarra-cover.webp", modelSrc: "/portfolio/models/guitarra.glb", modelDirection: [0.9356015, 0.1871203, 0.2993925] },
  "3d-pistola": { title: "Pistola futurista", mediaSrc: "/portfolio/Pistola_Futurista_360.gif", thumbnail: "/portfolio/thumbs/Pistola_Futurista-cover.webp", modelSrc: "/portfolio/models/pistola-futurista.glb", modelDirection: [0.9356015, 0.1871203, 0.2993924] },
  "3d-ruinas": { title: "Ruinas", mediaSrc: "/portfolio/Ruinas_360.gif", thumbnail: "/portfolio/thumbs/Ruinas-cover.webp", modelSrc: "/portfolio/models/ruinas-instanciadas.glb", modelDirection: [0.942851, 0.1414277, 0.3017123] },
  "3d-trono": { title: "Trono", mediaSrc: "/portfolio/Trono_360.gif", thumbnail: "/portfolio/thumbs/Trono-cover.webp", modelSrc: "/portfolio/models/trono.glb", modelDirection: [0.9356015, 0.1871203, 0.2993925] },
};

export const threeDProjectIds = Object.keys(threeDProjects);

export const projectsByCategory = {
  "Graphic desing and campaigns": [
    "graphic-lla",
    "graphic-cams",
    "graphic-minu",
    "graphic-amorinda",
    "graphic-lolla",
    "graphic-tu-amor-llega",
    "graphic-campana-esi",
  ],
  [THREE_D_CATEGORY]: threeDProjectIds,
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

// Proyectos que se presentan como video (algunos con varias piezas).
export const videoProjects = {
  "graphic-campana-esi": { title: "Campaña ESI", src: "/videos/COMP_01_QUIP_LOGO.mp4", thumbnail: "/portfolio/thumbs/campana-esi-54e1c9a89c.webp", videos: [
    { title: "Quip · Logo", src: "/videos/COMP_01_QUIP_LOGO.mp4" },
    { title: "Grilla · Campaña ESI", src: "/videos/COMP_02_GRILLA_CAMPANA_ESI.mp4" },
    { title: "Afiches · Campaña ESI", src: "/videos/COMP_03_AFICHES_CAMPANA_ESI.mp4" },
  ] },
  "graphic-tu-amor-llega": { title: "Tu Amor Llega", src: "/videos/motion-tu-amor-llega.mp4", thumbnail: "/portfolio/thumbs/tu-amor-llega-110b825733.webp" },
  "motion-hotwheels": { title: "Hot Wheels", src: "/videos/motion-hotwheels.mp4", thumbnail: "/portfolio/thumbs/motion-hotwheels-458ad0b7cb.webp" },
  "motion-xbox-gamepass": { title: "Xbox Game Pass", src: "/videos/motion-xbox-gamepass.mp4", thumbnail: "/portfolio/thumbs/motion-xbox-gamepass-f6bc0a353b.webp" },
  "motion-ba-massa": { title: "BA Animación 3D", src: "/videos/motion-ba-massa.mp4", thumbnail: "/portfolio/thumbs/motion-ba-massa-ea44bbf0bf.webp" },
  "motion-intro-zoom": { title: "Intro Haciendo Zoom", src: "/videos/motion-intro-zoom.mp4", thumbnail: "/portfolio/thumbs/motion-intro-zoom-8015a36dca.webp" },
  "motion-mcdonalds": { title: "McDonald's", src: "/videos/motion-mcdonalds.mp4", thumbnail: "/portfolio/thumbs/motion-mcdonalds-9ed57c8df4.webp" },
  "motion-minuba": { title: "Minuba", src: "/videos/motion-minuba.mp4", thumbnail: "/portfolio/thumbs/motion-minuba-19be6cb969.webp" },
  "motion-modulo-0": { title: "Módulo 0", src: "/videos/motion-modulo-0.mp4", thumbnail: "/portfolio/thumbs/motion-modulo-0-1b85686eb1.webp" },
  "motion-froot-loops": { title: "Froot Loops", src: "/videos/motion-froot-loops.mp4", thumbnail: "/portfolio/thumbs/motion-froot-loops-a7980c6652.webp", videos: [{ title: "Froot Loops · Pieza 1", src: "/videos/motion-froot-loops.mp4" }, { title: "Froot Loops · Pieza 2", src: "/videos/motion-froot-loops-2.mp4" }] },
  "motion-nike": { title: "Nike", src: "/videos/motion-nike.mp4", thumbnail: "/portfolio/thumbs/motion-nike-963f1823c0.webp" },
};

// Proyectos que se presentan como PDF.
export const graphicProjects = {
  "graphic-lla": {
    title: "La Casa de las Alianzas · Manual y Social Media",
    src: "/portfolio-docs/manual-lla.pdf",
    thumbnail: "/portfolio/thumbs/manual-lla-2b03342e4f.webp",
    description: "Manual de comunicación y diseño, junto con las piezas animadas de redes sociales de La Casa de las Alianzas.",
    videos: [
      { title: "Social Media · La Casa de las Alianzas", src: "/videos/socialmedia_normal_lla.mp4" },
      { title: "Social Media · San Valentín", src: "/videos/socialmedia_sanvalentinb.mp4" },
    ],
  },
  "graphic-cams": { title: "Manual de Marca CAMS", src: "/portfolio-docs/manual-cams.pdf", thumbnail: "/portfolio/thumbs/manual-cams-d278d65393.webp" },
  "graphic-minu": { title: "Manual Social Media MiNU 2026", src: "/portfolio-docs/manual-minu-2026.pdf", thumbnail: "/portfolio/thumbs/manual-minu-2026-666ef950d2.webp" },
  "graphic-amorinda": { title: "Rebrand Amorinda 2026", src: "/portfolio-docs/rebrand-amorinda-2026.pdf", thumbnail: "/portfolio/thumbs/rebrand-amorinda-2026-9af1430cf8.webp" },
  "graphic-lolla": { title: "Manual Lolla 2026", src: "/portfolio-docs/manual-lolla-2026.pdf", thumbnail: "/portfolio/thumbs/manual-lolla-2026-3e7f93d439.webp" },
};

// Casos de sitios web.
export const websiteProjects = {
  "web-minu": { id: "web-minu", thumbnail: graphicProjects["graphic-minu"].thumbnail, title: "MiNU", eyebrow: "Sitio institucional", description: "Sitio institucional para MiNU, una asociación civil juvenil que desarrolla programas de participación, derechos y movilidad segura.", context: "La web organiza la identidad y las distintas áreas de trabajo de MiNU: quiénes somos, programas, multimedia, sumate, contacto y noticias.", decisions: "La presentación prioriza una navegación institucional clara y una lectura por áreas, para que cada visitante pueda reconocer rápidamente la misión, las propuestas y las formas de participar.", participation: "Diseño integral del sitio y programación en WordPress.", url: "https://minu.org/" },
  "web-coalicion": { id: "web-coalicion", thumbnail: graphicProjects["graphic-cams"].thumbnail, title: "Coalición Argentina de Movilidad Segura", eyebrow: "Sitio institucional", description: "Sitio institucional para una iniciativa colaborativa de movilidad segura impulsada por MiNU.", context: "La web reúne la presentación de la Coalición, sus campañas, recursos, noticias, velocidades máximas seguras y vías de contacto.", decisions: "La estructura pone en primer plano la acción colectiva y facilita el acceso a recursos y campañas, manteniendo separada la identidad de la Coalición respecto del sitio de MiNU.", participation: "Diseño integral del sitio y programación en WordPress.", url: "https://coaliciondemovilidadsegura.ar/" },
};
