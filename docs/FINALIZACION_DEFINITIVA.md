# Finalización VIVO — 18 de diciembre de 2026

## Base y restauración

Fuente principal: origin/main, commit 67004a9fa77dfb25c8fa35aca6535b4c8467eb5b, descargado nuevamente de GitHub. No se utilizaron las copias antiguas del proyecto.

Punto de restauración local: etiqueta restauracion-antes-final-67004a9 y archivo hermano vivo-web-antes-final.bundle (449.693.599 bytes). git bundle verify terminó correctamente. Contiene el estado versionado anterior, incluidos recursos. Los originales audiovisuales no se modificaron ni eliminaron.

## Implementación

- AboutPage.jsx: selector DEMOREEL/MANIFESTO, Manifesto por defecto; un único video montado, pausa explícita antes de cambiar, sin autoplay. Transición de opacidad de 200 ms y respeto por movimiento reducido. Dimensiones iguales en los dos botones. Se conserva el control Play nativo. object-contain permite ver el cuadro completo sin cambiar el tamaño del bloque.
- buttons.css: variante monocromática del botón existente, con doble contorno, tipografía, tracking, hover y foco visibles.
- site.js: nuevas referencias independientes para los videos institucionales. Las tres referencias del fondo del Home permanecen sin cambios.
- StackedCards.jsx: sustitución del fondo abstracto por Hot Wheels, Manual Social Media MiNU 2026, Trono y Manual de Marca CAMS. Se conservan geometría, rotaciones, opacidades, profundidad, delays, scroll y dimensiones. Imágenes originales sin deformación ni recorte (object-contain), con carga diferida.
- youtubeVideos.js: todos los IDs completos, sin pendientes.
- portfolio.js: las dos piezas de Froot Loops dentro de su ficha existente, sin duplicar tarjetas.
- PortfolioPage.jsx: reparación de un error previo: anterior/siguiente en detalles de video y PDF apuntaban a la misma ficha. Ahora recorren los proyectos de la categoría. El carrusel de tarjetas no se rediseñó.

## Videos locales

| Video | Original | Producción | Duración |
|---|---:|---:|---:|
| MANIFESTO_final.mp4 | 166.943.922 bytes | 48.416.512 bytes | 67,84 s |
| Demoreel_vivo.mp4 | 322.246.178 bytes | 34.544.863 bytes | 69,30 s |

Archivos nuevos en public/videos/web/: manifesto-final.mp4, demoreel-vivo.mp4 y sus dos portadas WebP. H.264 1080p, 30 fps, yuv420p, AAC 160 kbit/s, faststart, CRF 22 con máximo 6 Mbit/s y buffer 12 Mbit/s. Se conservaron los archivos versionados anteriores. La preparación de producción sólo incluye los recursos referenciados.

Los dos MP4 nuevos se decodificaron completos con FFmpeg sin errores. Señal de audio: Manifesto media -24,5 dB / pico -3,1 dB; Demoreel media -18,7 dB / pico -1,1 dB. El antiguo piloto-final.mp4 no tiene pista de audio y dura 67,23 s; por eso no se reutilizó para la reproducción institucional.

## Publicaciones nuevas

Antes de subir se comprobó la lista completa de diez videos existentes. No había duplicados. Las cinco nuevas publicaciones quedaron No listadas, procesadas y sin avisos en Studio. Se mantuvo el patrón «Proyecto | VIVO», descripciones vacías como en las diez publicaciones anteriores, sin inventar créditos, y miniaturas automáticas del contenido.

| Proyecto | Fuente exacta | Enlace |
|---|---|---|
| McDonald's | McdonaldsAdd_TomasMassa_DMTN_Video2.mp4 | https://youtu.be/3VxUIe6PaAQ |
| MiNU BA | MINUBA_2026_.mp4 | https://youtu.be/xUEf27fAVv8 |
| Nike | NIKE_ADD.mp4 | https://youtu.be/g5yoTsupW6Q |
| Froot Loops · Pieza 1 | MOTION_FROOT LOOPS.mp4 (5,76 s) | https://youtu.be/VKMpnE_eN5s |
| Froot Loops · Pieza 2 | MOTION_FROOT_LOOPS.mp4 (12,42 s) | https://youtu.be/h-aNPUa3lkU |

Módulo 0 usa https://youtu.be/vNxx3nDES6w por confirmación expresa del usuario. El título externo dice Módulo 1 y pertenece a AsociacionMINU; no se renombró ni volvió a publicar.

## Pruebas ya ejecutadas antes del despliegue

- Reproducción de los dieciséis enlaces insertados desde un origen web local, con el mismo dominio youtube-nocookie del portfolio. Se observó readyState 4, reproducción activa y tiempo mayor a cero para todos. Incluye las diez publicaciones anteriores, Módulo 0 y las cinco nuevas. Tu Amor Llega y Xbox conservan avisos de derechos en Studio, pero reprodujeron en este entorno. No se garantiza acceso en todas las regiones.
- VIVO: Manifesto activo por defecto; ambos botones alternan, un video en DOM, video nuevo pausado a tiempo cero, sin autoplay. Ambos botones de escritorio: 190 × 42,5 px. Play habilita reproducción sin mute.
- Escritorio: composición institucional y abanico del CTA revisados visualmente, con separación del título y enlace mailto conservados.
- Vista real del navegador de prueba a 390 × 844: selector, estados, scroll y video completo; sin desbordamiento horizontal. Es emulación Chromium, no iPhone físico.
- Froot Loops: una tarjeta existente y dos iframes correctos en su ficha; categoría Motion Graphic y miniatura existente. Paginación de Motion Graphic comprobada.
- Sin errores de consola en la revisión local.
- npm run build:pages termina correctamente: 45 recursos, 51 archivos finales, aproximadamente 501,39 MiB; cero IDs pendientes; sin archivos individuales que alcancen 100 MiB. El visor 3D conserva su chunk diferido.

## Limitaciones previas fuera del pedido

Los links de Instagram, LinkedIn, TikTok y YouTube del pie apuntan a las páginas generales de esas plataformas. No se inventaron perfiles. Las dependencias existentes reportan siete vulnerabilidades en npm audit (dos moderadas, cuatro altas, una crítica); este trabajo no agregó dependencias ni aplicó actualizaciones mayores sin evaluar. Se mantiene la advertencia de tamaño del chunk diferido del visor 3D y la base Browserslist desactualizada.

## Publicación y checklist

Commit de implementación: b5ad3c93015de99a967ecbc9d22e754b78ea7027. La verificación de la versión pública y el checklist definitivo se completan después del despliegue. Las capturas reales se guardan fuera de producción en la carpeta hermana evidencias-web-final.

## Verificación definitiva en producción

Despliegue exitoso: https://github.com/vivoagenciamultimedial/vivoagenciamultimedial.github.io/actions/runs/50297170811, commit de código/configuración 4076719cce777de036fa2858a3fd935e475cbd70. El primer despliegue falló al consultar metadatos del artefacto inmediatamente después de subirlo; se agregó permiso de lectura de Actions y una espera acotada hasta que github-pages sea visible. El segundo despliegue terminó correctamente.

URL: https://vivoagenciamultimedial.github.io/. Se descargó el bundle público index-CUrpaGMV.js y se comparó su SHA-256 con dist: coincidencia exacta. Los dos MP4 y las dos portadas devuelven HTTP 200, con tamaños y tipos correctos.

Se observó Manifesto reproduciendo a 6,98 s y Demoreel a 9,26 s, sin mute. Cambio de fuente: sólo un video en DOM, el nuevo queda pausado a tiempo cero. Manifesto vuelve a estar activo al entrar a VIVO. Prueba de tamaño móvil también repetida en producción: 390 px, sin overflow horizontal y alternancia correcta.

Portfolio público: categorías Todos/3D Production/Motion Graphic, segunda página, ficha Froot Loops con ambos iframes correctos y navegación Froot Loops → Nike verificados. El CTA público conserva abanico, distancias, titular, línea y mailto. Sin errores de consola en la revisión pública. No se probaron equipos físicos ni Safari/iPhone reales.

Las capturas JPEG reales están en la carpeta hermana evidencias-web-final: vivo-manifesto-publicado.jpg, vivo-demoreel-publicado.jpg, vivo-mobile-publicado.jpg, home-cta-publicado.jpg, portfolio-froot-loops-publicado.jpg y youtube-publicaciones.jpg. No se publican como recursos del sitio.

### Validación auditiva manual completada

El entorno rechazó la captura de sonido del sistema porque el modelo no admite entrada de audio. Se comprobó existencia y decodificación completa de pistas, señal no silenciosa y reproducción del navegador sin mute; no se afirmó una escucha auditiva. Se solicitó al usuario confirmar cómo se escuchan ambos videos y la detención del audio al cambiar. El usuario confirmó expresamente: «Sí, ambos se escuchan y el sonido se detiene al cambiar». Esta validación auditiva fue realizada por el usuario sobre la web publicada.

## Checklist actualizado

### Sección VIVO
- [x] Incorporación del botón DEMOREEL.
- [x] Incorporación del botón MANIFESTO.
- [x] Diseño monocromático de los botones.
- [x] Estados activos e inactivos y dimensiones constantes.
- [x] MANIFESTO seleccionado por defecto.
- [x] Integración del Demoreel definitivo con pista de audio.
- [x] Actualización del Manifesto definitivo con pista de audio.
- [x] Selector audiovisual, Play, transición y pausa del anterior.
- [x] Confirmación auditiva de ambos videos y del corte de sonido al cambiar: comprobada por el usuario en la web publicada.

### YouTube
- [x] McDonald's publicado.
- [x] MiNU BA publicado.
- [x] Módulo 0 verificado mediante el enlace confirmado, sin republicarlo.
- [x] Nike publicado.
- [x] Ambas piezas de Froot Loops publicadas.
- [x] Títulos y descripciones coherentes con los diez videos previos, sin créditos inventados.
- [x] Miniaturas del contenido y ausencia de duplicados comprobadas.
- [x] Procesamiento, visibilidad No listado y reproducción insertada comprobados.

### Portfolio
- [x] Vinculación de McDonald's.
- [x] Vinculación de MiNU BA.
- [x] Vinculación del enlace confirmado de Módulo 0.
- [x] Vinculación de Nike.
- [x] Ambas piezas de Froot Loops en una única ficha existente.
- [x] Reproducción insertada de las diez publicaciones anteriores.
- [x] Revisión de enlaces audiovisuales y reparación de navegación en detalles.

### Home
- [x] Selección de cuatro miniaturas reales y diferentes.
- [x] Reemplazo de los cuadrados abstractos.
- [x] Conservación de la animación original.
- [x] Composición, separación y proporciones revisadas.
- [x] CTA de contacto, línea y textos conservados; enlace mailto comprobado.

### Publicación definitiva
- [x] Revisión visual de las secciones modificadas.
- [x] Revisión funcional de los cambios y navegación.
- [x] Verificación responsive en Chromium de escritorio y 390 × 844.
- [x] Compilación sin errores local y en GitHub Actions.
- [x] Actualización del repositorio de GitHub sin temporales ni credenciales.
- [x] Despliegue exitoso.
- [x] Verificación de la web pública y coincidencia del bundle.
- [x] Informe con enlaces, archivos, capturas y limitaciones.

**Estado: implementación solicitada 100%; checklist verificado 37 de 37 (100%). La validación auditiva manual fue confirmada por el usuario.**

