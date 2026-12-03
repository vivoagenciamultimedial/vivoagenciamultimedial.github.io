# Videos optimizados — 3/12/2026

Se reemplazaron sólo las copias web por los archivos proporcionados por el usuario:
- demoreel.mp4 → public/videos/web/piloto-final.mp4: 45.802.303 → 11.688.801 bytes. H.264, 1920×1080, 60 → 30 fps, duración 67,217 → 67,233 s. Sin audio, como el fondo anterior.
- manifesto.mp4 → public/videos/web/manifesto.mp4: 65.543.750 → 22.329.182 bytes. H.264, 1920×1080, 29,97 fps, duración 67,840 s. Conserva AAC estéreo.

Ambos archivos nuevos se decodificaron completos con FFmpeg sin errores. Se añadieron parámetros de versión a sus referencias en src/data/site.js para renovar la caché. El manifiesto de publicación incluye ambos archivos.

Respaldo adicional de las copias web anteriores: C:\Users\tomas\Documents\Codex\2026-12-01\trabaj-con-los-archivos-originales-ubicados-2\work\videos-before-friend-20261203. Los archivos entregados por el usuario y los originales de alta resolución no se modificaron.

npm run build:pages: correcto. Publicación: 37 archivos, 443,22 MiB (antes 516,97 MiB).

Se redujo el peso y la frecuencia de cuadros del demoreel. Todavía no se comprobó si desaparece la traba en las otras computadoras: requiere repetir la prueba en esos equipos. En este cambio no se modificaron las animaciones ni el dibujo de las palabras.
