# Video y luz restaurados — 3 de diciembre de 2026

Se recuperó el diseño anterior a 707fd4c usando 5b1caa1 como referencia. Se reemplazó su implementación, conservando el video dentro de las letras y la proyección de luz. Los originales y recursos de portfolio no se modificaron.

## Efecto y rendimiento

Un canvas por palabra combina relleno y luz sin SVG foreignObject. La luz reutiliza un desenfoque pequeño y seis capas en lugar de cuarenta. Actualiza como máximo aproximadamente 12 veces por segundo; durante scroll conserva el último cuadro y mueve sólo la composición. Reanuda 160 ms después del último evento. Se suspende fuera de pantalla y con pestaña oculta. Con movimiento reducido conserva un cuadro.

Prueba local instrumentada: navegador integrado Chromium, 1280 × 720, Vite desarrollo, sin limitación de CPU. Seis pares de scroll de 0,1 página abajo/arriba: 387,3 ms, cero drawImage/getImageData/putImageData durante la secuencia, cero tareas largas. Intervalos del navegador automatizado p50 6,1 ms y p95 6,3 ms; no representan FPS garantizados de equipos físicos. Antes de la optimización, la muestra guardada en PALABRAS_RENDIMIENTO.json registraba 8.978 drawImage y 207 lecturas de píxeles. Las muestras tienen distinta duración.

La medición previa de ese JSON corresponde a la versión estática descartada; no describe el diseño actual. Se verificó visualmente el video y los rayos en una página normal sin instrumentos.

## Entrada móvil

Pantallas de hasta 640 px o puntero táctil entran directamente al contenido. No montan la máscara SVG de la intro ni interceptan sus gestos. Escritorio conserva intro y agrega botón accesible Entrar al sitio. Se completa el gesto táctil parcial donde la intro sigue disponible.

## Verificaciones

Entrada por botón en escritorio; vista de 390 × 844 px, scroll, navegación a Portfolio, filtro 3D Production y regreso a Inicio comprobados en Chromium. Sin errores de consola en esas pruebas. La vista estrecha no sustituye Safari ni un iPhone físico. No se garantiza fluidez universal: falta repetir en el teléfono y las computadoras que reportaron el problema.
