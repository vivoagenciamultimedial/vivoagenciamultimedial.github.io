# Cambios en el código de la web de VIVO

## Qué se cambió

### 1. Orden del proyecto
Todo el sitio estaba en un solo archivo (`src/VivoParallaxPrototype.jsx`, 1343 líneas).
Ahora está dividido:

| Carpeta              | Qué hay                                                        |
|----------------------|----------------------------------------------------------------|
| `src/App.jsx`        | Intro del logo y video de fondo                                |
| `src/pages/`         | Inicio, VIVO (nosotros) y Portfolio                            |
| `src/components/`    | Las piezas de cada página (nav, footer, tarjetas, visor 3D…)   |
| `src/data/`          | **Los textos y proyectos para editar**: portfolio, YouTube, contacto y redes |
| `src/styles/`        | CSS separado: base, botones y visor 3D                          |
| `docs/`              | Los informes que estaban sueltos en la raíz                    |

El README explica dónde tocar para cada cosa (agregar un proyecto, cargar un ID de YouTube, etc.).
Los scripts de publicación (`scripts/`) hacen lo mismo que antes, pero ahora se pueden leer.

También se borró código que no se usaba (un modal que nunca se abría, un componente sin usar y animaciones con valores fijos).

### 2. Unidades CSS
Los tamaños pasaron de `px` a `rem` y los breakpoints a `em`. Con la configuración normal del
navegador se ve exactamente igual; la diferencia es que ahora respeta si alguien agranda la letra del navegador.

### 3. Arreglos para que se vea igual en todas las computadoras
Se probó la web publicada en varios tamaños de pantalla y se corrigió:

- **Celular: la intro no se podía pasar.** Sólo avanzaba con la rueda del mouse; deslizando el dedo
  no pasaba nada. Ahora se abre deslizando el dedo y también con el teclado (flecha abajo, espacio, Enter).
- **Video de fondo cargado 5 veces.** La intro, el fondo y las tres palabras tenían cada uno su propio
  video. Ahora hay uno solo y los demás lo copian, así se descarga una vez y anda mejor en PCs lentas.
- **"Resonancia / Refracción / Atracción" se veían en distinta posición según la pantalla.** Ahora se
  mueven según dónde está el bloque en la pantalla y se alinean siempre al quedar centrado.
- **Pantallas bajas** (notebooks con escala de Windows al 125–150%): el bloque "De sentirlo a hacerlo
  real" no entraba; ahora sí.
- **Celular:** el alto de pantalla ya no queda tapado por la barra del navegador, y en el portfolio las
  tarjetas pasan a varias filas en vez de quedar cortadas.

En una pantalla de escritorio normal, la web se ve igual que antes.

## Qué tenés que hacer

1. **Hacé una copia de seguridad** de tu carpeta del proyecto (o asegurate de tener todo pusheado).
2. En tu proyecto, **borrá** estos archivos y carpetas viejos:
   - la carpeta `src/` completa
   - la carpeta `scripts/` completa
   - `PORTFOLIO_3D.md`, `PUBLICACION_PENDIENTE.md` y `YOUTUBE_ESTADO.md` (ahora están en `docs/`)
3. Descomprimí el zip y **copiá todo lo que hay dentro de la carpeta `VIVO web ordenada`** a tu
   proyecto, reemplazando cuando te pregunte
   (`src/`, `scripts/`, `docs/`, `README.md`, `.gitignore`, `tailwind.config.js`, etc.).
   La carpeta `public/` no viene en el zip y no se toca.
4. Probala en tu compu:
   ```bash
   npm install
   npm run dev
   ```
   Para probarla en el celular (conectado al mismo wifi): `npm run dev -- --host` y abrí desde el
   teléfono la dirección "Network" que aparece en la terminal.
5. Revisá sobre todo:
   - que la intro abra con la rueda, con el dedo en el celular y con la flecha abajo;
   - que las palabras Resonancia / Refracción / Atracción se vean con el video adentro;
   - que el fondo del inicio cambie de video al terminar cada uno.
6. Si todo está bien, probá también el build de publicación y después subí los cambios:
   ```bash
   npm run build:pages
   git add -A
   git commit -m "Reorganiza el proyecto y corrige la vista en distintas pantallas"
   git push
   ```

## Recomendado (no lo puede hacer nadie más que vos)

- **Comprimir los videos pesados.** `public/videos/web/piloto-final.mp4` pesa 45 MB y es uno de los
  fondos del inicio; `manifesto.mp4` pesa 65 MB. Con HandBrake (gratis), preset "Fast 1080p30" y
  calidad RF 24–28, quedan en 5–10 MB sin diferencia visible. Guardalos con el mismo nombre.
  Es lo que más va a mejorar la carga con internet lenta.

## Detalles que se ven en la web y quedaron sin cambiar (decidí vos)

- La categoría dice "Graphic **desing**" en vez de "design".
- En el footer, el portfolio dice "Producción 3D / Web / Motion graphics", pero las categorías
  son "3D Production / Websites / Motion Graphic".
- Los íconos de redes llevan a instagram.com, linkedin.com, etc. genéricos, no a los perfiles de VIVO
  (se cambian en `src/data/site.js`).
- La pestaña del navegador dice "VIVO Web Prototype" (en `index.html`) y no hay ícono (favicon).
