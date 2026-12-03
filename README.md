# VIVO — Agencia multimedial

Sitio de VIVO hecho con React + Vite + Tailwind CSS 3 + Framer Motion (y Three.js para el visor 3D del portfolio).
Se publica en GitHub Pages: https://vivoagenciamultimedial.github.io/

## Cómo correrlo

```bash
npm install
npm run dev        # desarrollo en http://localhost:5173/
npm run build      # build normal en dist/
npm run build:pages  # build de publicación (lo que corre el deploy)
```

## Estructura

```text
├── .github/workflows/deploy.yml   Deploy automático a GitHub Pages al pushear a main
├── docs/                          Informes de publicación, YouTube y visor 3D
├── public/                        Recursos estáticos (videos, PDFs, GIF, GLB, fuentes)
│   ├── fonts/
│   ├── portfolio/                 GIF 360°, models/ (GLB) y thumbs/ (portadas .webp)
│   ├── portfolio-docs/            PDFs de los proyectos gráficos
│   └── videos/web/                Videos de fondo y manifiesto
├── scripts/
│   ├── prepare-pages.mjs          Copia a .pages-public SOLO los recursos que usa el código
│   └── check-pages.mjs            Valida tamaños y estado de YouTube antes de publicar
└── src/
    ├── main.jsx                   Punto de entrada (monta <App/> e importa los estilos)
    ├── App.jsx                    Intro del logo + video de fondo compartido
    ├── pages/                     HomePage, AboutPage, PortfolioPage
    ├── components/
    │   ├── brand/                 Isologo VIVO (LogoPaths)
    │   ├── intro/                 Pantalla inicial (LogoReveal, ScrollHint)
    │   ├── layout/                SiteShell (navegación entre páginas), Nav, Footer, SocialIcon
    │   ├── home/                  Bloques del inicio (hero, palabras con video, órbita, cartas…)
    │   ├── media/                 VideoMirror: replica el video de fondo en un canvas
    │   └── portfolio/             Tarjeta, vista de detalle, video de YouTube, visor 3D
    ├── data/                      Contenido editable: proyectos, videos de YouTube, contacto y redes
    ├── hooks/                     Hooks reutilizables
    ├── lib/                       Lógica sin UI (visor Three.js, constantes visuales)
    └── styles/                    base.css (Tailwind + fuentes), buttons.css, model-viewer.css
```

## Tareas frecuentes

| Quiero…                                   | Archivo                         |
|-------------------------------------------|---------------------------------|
| Agregar o editar un proyecto del portfolio | `src/data/portfolio.js`         |
| Cargar el ID de YouTube de un video        | `src/data/youtubeVideos.js`     |
| Cambiar los videos de fondo del inicio     | `src/data/site.js`              |
| Cambiar mail, teléfono o redes             | `src/data/site.js`              |
| Cambiar el estilo de los botones           | `src/styles/buttons.css`        |

Los recursos nuevos van en `public/` y se referencian con ruta absoluta (`"/portfolio/thumbs/x.webp"`).
`prepare-pages.mjs` detecta automáticamente qué archivos se usan; como `.gitignore` ignora `public/**`,
los recursos de producción se agregan a git explícitamente (`git add -f`).

## Convención de unidades CSS

- **rem** para tamaños de texto, espaciados y medidas de layout (1rem = 16px).
- **em** para los breakpoints (`tailwind.config.js` y `@media`).
- **vw / vh / %** para medidas relativas a la pantalla.
- **px** sólo para bordes y outlines finos, sombras/blur y geometría calculada en JavaScript
  (canvas, SVG de la intro, órbita de tiles, desplazamientos ligados al scroll).

## Breakpoints

Los de Tailwind: `sm` 40em (640px) · `md` 48em (768px) · `lg` 64em (1024px) · `xl` 80em · `2xl` 96em.

## Cómo funciona el video de fondo

Hay **un solo** `<video>` de fondo (en `HomeHero`). La intro del logo y las palabras
"Resonancia / Refracción / Atracción" no tienen video propio: lo replican cuadro a cuadro
con `VideoMirror`. Así se descarga y decodifica una sola vez y todo queda sincronizado.

## Cómo se abre la intro

Rueda del mouse o touchpad, deslizando el dedo en pantallas táctiles, o con el teclado
(flecha abajo, AvPág, espacio o Enter; flecha arriba / RePág la vuelven a cerrar).

## Recomendaciones para videos

- Formato `.mp4`, codec H.264, sin audio o muted.
- Ideal 1920×1080, menos de 20 MB por archivo (GitHub rechaza archivos de 100 MB o más).
