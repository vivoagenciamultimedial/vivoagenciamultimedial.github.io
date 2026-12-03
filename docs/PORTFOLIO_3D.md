# VIVO — Integración de inspección 3D en el portfolio

Fecha: 2 de diciembre de 2026.

Proyecto real modificado: `C:\Users\tomas\OneDrive\Desktop\TESIS\Branding\web\WEB - TERMINADA\vivo-web - Copy`. No se creó un ZIP ni se publicó el sitio. Se leyó el informe de exportación antes de editar. No se encontraron instrucciones AGENTS.md en el repositorio ni en sus carpetas antecesoras.

## Archivos guardados

Dentro del proyecto:

- `src/VivoParallaxPrototype.jsx`: rutas de modelos y vista de detalle 3D; retorno de foco a la tarjeta y al cambiar de detalle.
- `src/Project3DMedia.jsx`: GIF/portada inicial, botón Explorar en 3D, estados de carga/error, cancelación, restablecimiento y alternativa animada. Es una interfaz liviana, sin importaciones de Three.js.
- `src/modelViewer.js`: módulo de Three.js cargado únicamente al pulsar Explorar en 3D.
- `src/index.css`: estilos limitados al visor y sus controles.
- `package.json` y `package-lock.json`: se agregó Three.js 0.180.0 exacto. No se actualizaron las demás dependencias.
- `public/portfolio/models/`: avion.glb, guitarra.glb, pistola-futurista.glb, ruinas-instanciadas.glb y trono.glb. No contiene archivos Blender, copias editables ni texturas externas.
- `dist/`: compilación de producción regenerada con npm run build.
- `PORTFOLIO_3D.md`: este informe.

Variante nueva, conservando el GLB original:

- `C:\Users\tomas\OneDrive\Desktop\renders\models_to_web\glb\ruinas-instanciadas.glb` (12.120.840 bytes).
- `C:\Users\tomas\OneDrive\Desktop\renders\models_to_web\INFORME_RUINAS_INSTANCIADAS.md`.
- Evidencias en `C:\Users\tomas\OneDrive\Desktop\renders\models_to_web\verification\ruinas-instanciadas-*`.

Los cinco GLB de exportación originales existen y coinciden con sus hashes del manifiesto. Son autocontenidos: no requieren archivos de textura externos. Los recursos de producción se comprobaron contra los GLB de origen por SHA-256.

## Carga y presentación

La grilla conserva sus miniaturas livianas, entrada escalonada, hover, categorías, carrusel y paginación. Se comparó el bloque de grilla con el respaldo: no cambió salvo el identificador usado para devolver el foco a la tarjeta.

El detalle comienza con el GIF original. Si el usuario prefiere movimiento reducido, comienza con una portada estática y permite activar el GIF expresamente. Explorar en 3D descarga primero el módulo del visor y después únicamente el GLB seleccionado. Ni las tarjetas ni la entrada al detalle inicializan Three.js o descargan modelos. Cambiar de detalle vuelve a la presentación inicial y requiere otra activación expresa.

El visor permite arrastre con mouse o un dedo, zoom mediante rueda o pellizco, límites de acercamiento/alejamiento y Restablecer vista. Se encuadra el conjunto por sus dimensiones y la relación de aspecto disponible. No hay rotación automática ni amortiguación continua. La iluminación PBR incluye un entorno de reflexión para apreciar metal y brillo, sin sombras ni posprocesado. El fondo mantiene el negro de VIVO.

Con foco en el canvas: flechas para girar, + / − para zoom, Inicio para restablecer y Escape para volver a la animación. Los controles tienen foco visible. Las cargas y errores se anuncian con status/alert. El foco vuelve a un control visible al cancelar, fallar o abandonar el visor.

## Renderizado y liberación

El render se solicita bajo demanda. En reposo no existe un bucle de animación del visor. IntersectionObserver y visibilitychange detienen las solicitudes cuando el visor sale de pantalla o la pestaña está oculta. El DPR máximo es 1,5 en escritorio y 1 para Ruinas o para un visor estrecho.

Al salir, cambiar de proyecto, cancelar o fallar se aborta fetch, se invalida cualquier resultado tardío del import/parse, se cancela el frame pendiente y se desconectan observadores y eventos. Se liberan OrbitControls, buffers de instancias, geometrías, materiales, texturas, ImageBitmap, entorno PBR, listas del renderer y contexto WebGL. El parseo interno de un GLB y la descarga nativa de un import dinámico no ofrecen cancelación directa: si terminan tarde, el resultado no se monta y sus recursos se liberan.

## Ruinas — optimización y conservación

La variante usa EXT_mesh_gpu_instancing. GLTFLoader de Three.js 0.180.0 lo soporta de forma nativa, con WebGL 2; no requiere Draco, Meshopt, WASM ni otro decodificador. También se conserva KHR_texture_transform. Los originales no se sobrescribieron.

Se agruparon 976 piezas repetidas en siete lotes GPU. Quedan cinco piezas individuales. El total sigue siendo 981 piezas y 1.007.117 triángulos visibles: la optimización reduce llamadas de dibujo, no elimina vegetación ni detalle. Las llamadas medidas en el renderer bajan de 981 a 12. Se fusionaron materiales exactamente equivalentes (11 entradas a 4) y referencias redundantes.

Se verificaron bytes idénticos de las texturas y de los atributos/índices de las 12 geometrías únicas. Los límites calculados sobre los vértices y todas las transformaciones difieren sólo en aproximadamente 10⁻⁸ unidades por precisión numérica. Con cámara e iluminación comunes, la diferencia media de imagen fue 0.0324 niveles sobre 255; el 0.160 % de canales difirió más de 8 niveles, principalmente en bordes y cálculo de instancias. Las capturas se revisaron visualmente. No se aplicó compresión nueva.

El validador glTF no informa errores ni advertencias de estructura. Informa que no valida internamente EXT_mesh_gpu_instancing; por eso se complementó con carga real mediante GLTFLoader, verificación de geometría/texturas y comparación visual.

## Ruinas — rendimiento por separado

Prueba independiente: Chromium 141, 800 × 650, DPR 1, 24 cuadros medidos luego del calentamiento. Backend detectado: ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero) (0x0000C0DE)), SwiftShader driver).

| Medición | GLB original | Variante instanciada |
|---|---:|---:|
| Llamadas por cuadro | 981 | 12 |
| Triángulos visibles | 1007117 | 1007117 |
| Mediana de envío/render CPU (ms) | 2.70 | 0.50 |
| P95 de envío/render CPU (ms) | 3.70 | 0.80 |
| Intervalo medio entre callbacks RAF (ms) | 914.69 | 916.61 |

La menor duración CPU no demuestra una tasa de cuadros fluida. Los callbacks RAF del entorno headless/software avanzaron alrededor de cada 0,9 segundos, de modo que esta prueba NO acredita fluidez real ni compatibilidad móvil. El entorno puede introducir throttling, además del trabajo de render; no se atribuye todo el intervalo a la geometría. Se conserva el GIF inicial y la opción de volver a él. Ruinas muestra una nota breve y, ante ocho cuadros de interacción con retraso sostenido, cierra el visor y vuelve a la presentación animada con una explicación. Este comportamiento también se probó mediante lentitud inducida.

## Comprobaciones ejecutadas

- Grilla, Todos → 3D Production, páginas y hover sin GLB ni código del visor.
- Render detenido en reposo, fuera de vista y con visibilitychange oculto.
- Modelo Avión.
- Modelo Guitarra eléctrica.
- Modelo Pistola futurista.
- Modelo Ruinas.
- Modelo Trono.
- Navegación repetida y cambio directo: contextos perdidos y canvas retirados.
- Carga pendiente cancelada al salir, sin inicialización tardía.
- Error HTTP, reintento y pérdida de contexto recuperan presentación inicial.
- Ruinas: alternativa automática ante interacción lenta simulada.
- Cinco modelos a 390 × 844, DPR limitado y rotación táctil emulada.
- Sin WebGL: alternativa sin descarga GLB; movimiento reducido con portada estática y animación optativa.
- Zoom por pellizco con dos contactos táctiles en los cinco modelos.
- Capturas de los cinco modelos en escritorio y a 390 × 844 con DPR de dispositivo 3, comprobando que el buffer del visor esté limitado a DPR 1 en ese tamaño.
- Texturas, materiales y encuadre revisados en las capturas de la aplicación.
- Compilación npm run build: finalizada con código 0. El bundle del visor está separado (aproximadamente 592 KB sin gzip, 149,5 KB con gzip) y sólo se solicita al activarlo. Vite informa el tamaño mayor a 500 KB de ese chunk; no se ocultó el aviso.

## Límites pendientes

- Las pruebas móviles son de tamaño y gestos emulados en Chromium, no de un teléfono físico. No se certifican Safari/iOS, Android real, consumo de batería ni fluidez móvil.
- La entrada de la intro preexistente se avanzó con eventos de rueda para preparar el ensayo móvil; no se modificó ni se validó la navegación táctil de esa intro, que está fuera del portfolio.
- La suspensión de pestaña oculta se verificó simulando document.hidden y visibilitychange, además de sacar físicamente el canvas del viewport.
- Se comprobó que nueve contextos creados durante la navegación se perdieran y sus canvas se retiraran. No se midió directamente la memoria de una GPU física.
- Permanecen las aproximaciones PBR de follaje descritas en el informe original de exportación. La variante instanciada conserva la apariencia del GLB preparado, no convierte nuevamente los materiales Blender.

Las evidencias detalladas, capturas y resultados JSON se guardaron en la carpeta outputs de este chat. No se afirma que una comprobación en hardware real haya pasado.
