# VIVO Web Prototype

Proyecto React + Vite + Tailwind + Framer Motion.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrí el link local que indique Vite, normalmente:

```text
http://localhost:5173/
```

## Estructura de assets

- `public/videos/` → videos del hero/home. El archivo actual está como `home-bg-01.mp4`.
- `public/images/` → imágenes generales.
- `public/portfolio/` → miniaturas/proyectos del portfolio.
- `public/team/` → fotos del equipo.
- `public/svg/` → logos e íconos SVG.

## Cambiar video del Home

Reemplazá:

```text
public/videos/home-bg-01.mp4
```

por otro MP4 con el mismo nombre, o cambiá la constante `HOME_VIDEO` en:

```text
src/VivoParallaxPrototype.jsx
```

## Recomendaciones para videos

- Formato: `.mp4`
- Codec: H.264
- Sin audio o muted
- Ideal: 1920x1080
- Peso sugerido: menos de 20 MB por archivo
