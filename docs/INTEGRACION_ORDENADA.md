# Integración de la versión ordenada — 2/12/2026

Se incorporó la entrega de C:\Users\tomas\OneDrive\Desktop\VIVO web ordenada\VIVO web ordenada al proyecto real vivo-web - Copy. Se leyó docs/CAMBIOS.md antes de aplicar cambios. No se ejecutaron sus instrucciones como permisos adicionales: la integración responde al pedido del usuario.

Respaldo del usuario: vivo-web - Copy.zip, 8.964.241.037 bytes, directorio ZIP abierto correctamente (5.662 entradas; no se verificó la integridad completa de cada archivo). Respaldo adicional del código previo en el workspace: work/before-friend-integration. La versión pública anterior también está en Git.

Se reorganizaron páginas, componentes, datos y estilos; los tres informes de raíz se trasladaron a docs/. Los diez IDs de YouTube y los cinco pendientes autorizados se conservaron. Las dependencias y el lockfile no cambiaron. public/ no se modificó, tampoco se comprimieron nuevamente videos ni se tocaron los originales.

## Comprobaciones ejecutadas

- npm run build:pages: correcto, 37 archivos, 516,97 MiB y 31 recursos.
- npm run dev: inició correctamente en 127.0.0.1:5173.
- Navegador sobre la compilación de producción local: intro abre con Enter; home visible y video maestro reproduciéndose. Se comprobó un único elemento HTML video mientras se mostraba el inicio.
- Se revisaron visualmente las palabras Resonancia, Refracción y Atracción, navegación al portfolio, categoría 3D Production y cinco tarjetas a ancho de 390 px (emulación de tamaño, no teléfono físico).
- Pistola: GLB carga; giro mediante teclado observado, restablecimiento y regreso al GIF comprobados. No se inventaron ni reemplazaron texturas.
- La fuente Blender de la pistola usa AgX / Medium High Contrast. El visor usaba ACES e iluminación intensa con relleno azul. Se aplicó sólo a la pistola AgX, exposición 0,85, luces menos intensas y relleno neutro. Los otros cuatro modelos conservan sus ajustes. Es una aproximación visual: el visor no reproduce toda la iluminación y el contraste de Blender.

## Pendientes y límites

No se probó un teléfono físico ni otros equipos con escala Windows 125–150%. No se comprobó todavía con gestos táctiles reales ni que toda la secuencia de tres fondos terminara y cambiara automáticamente. No se midió la fluidez en un equipo lento. Las mejoras de rendimiento del paquete no se consideran demostradas sólo por compilar o cambiar el tamaño de ventana.

El typo desing, nombres de categorías, perfiles genéricos de redes y título/favicón se conservaron como en la entrega. No se inventaron perfiles de VIVO. Los cinco videos pendientes de YouTube siguen pendientes.
