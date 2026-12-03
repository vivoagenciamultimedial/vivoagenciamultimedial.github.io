# Luz adaptable y entrada animada — 3 de diciembre de 2026

## Respaldo estable

Versión 5b8e4a6 conservada en la carpeta hermana `vivo-web - ESTABLE 2026-12-03 5b8e4a6` y etiqueta Git `estable-2026-12-03-luz`. Incluye los 82 archivos versionados, código, lockfile y recursos de producción, más una nota: 83 archivos, 442,47 MiB. Todos los archivos copiados se verificaron por SHA-256 antes de editar. No incluye node_modules (npm ci lo reconstruye), archivos de trabajo de renders ni recursos locales sin uso que no se publican.

## Apariencia y adaptación

Se reemplazaron las seis copias espaciadas de luz por 16 a 24 muestras próximas, con un desenfoque pequeño reutilizado, para suavizar las bandas. Se conserva video dentro de las letras. La luz se compone aditivamente: los colores oscuros aportan poca luz sin leer y modificar píxeles del video en CPU. Se eliminaron getImageData y putImageData del efecto.

Tres perfiles compartidos entre las palabras:

| Perfil | Intervalo mínimo entre dibujos | Muestras | Resolución de luz |
| --- | --- | --- | --- |
| Completo | 100 ms | 24 | 1/2 |
| Equilibrado | 160 ms | 20 | 1/3 |
| Económico | 250 ms | 16 | 1/4 |

El relleno de la letra mantiene su resolución. Cuatro o menos procesadores lógicos o hasta 4 GB de memoria, cuando el navegador informa esos datos, empiezan en equilibrado. La media de costo de dibujo superior a 5 ms o retrasos de temporizador superiores a 50 ms, sostenidos durante ocho muestras, bajan un nivel. No cambia continuamente de calidad ni guarda datos del equipo. Recargar inicia otra evaluación. El costo de envío de comandos de canvas no mide todo el trabajo asíncrono de GPU: la adaptación es una heurística, no una garantía universal.

Se conserva congelación del cuadro durante scroll y suspensión al ocultar la pestaña o salir del encuadre. Movimiento reducido conserva un cuadro.

## Botón de entrada

En escritorio, Entrar al sitio utiliza la misma progresión y máscara que la rueda, animada durante 1,8 segundos más la estabilización del resorte. Ya no salta al final. Movimiento reducido conserva entrada inmediata. En móvil se mantiene el acceso directo para no reintroducir la máscara que bloqueaba Safari.

## Verificaciones ejecutadas

- Respaldo: coincidencia SHA-256 de todos los archivos copiados.
- Pruebas Node con assert: selección inicial, reducción por costo, reducción por demora y ausencia de oscilación. Los valores de costo/demora de esas pruebas son simulados.
- Navegador integrado Chromium local, 1280 × 720: se observó logo creciendo tras activar el botón y Home visible al finalizar; se revisó video y luz en las letras.
- Secuencia de seis pares de scroll de 0,1 página: 387,7 ms, cero llamadas drawImage/getImageData/putImageData durante el desplazamiento, cero tareas largas.
- En reposo: 5.841 drawImage en 6.100,7 ms en perfil completo; 2.550 en 8.688,3 ms tras simular un presupuesto bajo (perfil económico). Aproximadamente 69% menos llamadas por segundo. Cero lecturas/escrituras de píxeles en ambas muestras y cero tareas largas. Son muestras cortas, instrumentadas y de distinta duración; no miden consumo eléctrico ni FPS físicos ni toda la GPU.
- Se comprobó el perfil económico visualmente tras la simulación y sin errores de consola.
- Vista de 390 × 844: acceso directo, scroll y navegación a Portfolio comprobados. No se probó un iPhone físico ni la computadora menos potente del usuario.

La página de medición y el botón de simulación se guardaron fuera del proyecto y no se publican. Los informes anteriores describen versiones anteriores.
