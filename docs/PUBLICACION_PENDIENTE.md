# VIVO publicada — 2 de diciembre de 2026

Web: https://vivoagenciamultimedial.github.io/
Repositorio: https://github.com/vivoagenciamultimedial/vivoagenciamultimedial.github.io
Despliegue: https://github.com/vivoagenciamultimedial/vivoagenciamultimedial.github.io/actions/runs/46978801307
Estado del despliegue: completed / success.

## Versión publicada

Diez videos vinculados a YouTube. Cinco pendientes muestran «Video próximamente disponible»: McDonald’s, Minuba, Módulo 0, Froot Loops y Nike. Sus MP4 no se incluyen. Los originales siguen intactos en el proyecto local.

`npm run build:pages` correcto: 37 archivos, 516,98 MiB. Git contiene el código y solamente los 31 recursos usados. Sin copias editables ni videos originales de portfolio.

## Verificaciones ejecutadas

- Web pública devuelve HTTP 200 y se abrió en navegador sin sesión de GitHub.
- Inicio y navegación al portfolio desde la URL pública comprobados.
- Hot Wheels se reprodujo insertado desde la web pública: el tiempo avanzó y se observó el video.
- Segunda página de Motion Graphic y aviso de Minuba comprobados en la compilación local de la misma versión.
- Los 31 recursos públicos devolvieron HTTP 200. Los tamaños coinciden; para los siete servidos comprimidos por HTTP se comparó SHA-256 del contenido descomprimido con el archivo original y coincidió. Esta compresión HTTP la gestiona Pages y no requiere decodificador GLB adicional.
- Despliegue oficial de GitHub Actions finalizó con success.

## Verificaciones pendientes

No se probaron individualmente los otros nueve reproductores de YouTube ni todos los recorridos en la URL pública. Tu Amor Llega tiene contenido reclamado: restricciones de reproducción e inserción pendientes de comprobar. No se realizó una prueba nueva en teléfono físico ni una prueba nueva de rendimiento del visor Ruinas en esta publicación. Las verificaciones anteriores del visor están en PORTFOLIO_3D.md.

## Actualización posterior

Cuando YouTube habilite el cupo, subir los cinco pendientes como No listado, comprobar reproducción e inserción y completar sus IDs en src/youtubeVideos.js. Ese archivo contiene también la lista explícita de pendientes autorizados. Con un ID válido, el reproductor reemplaza el aviso automáticamente. Ejecutar npm run build:pages y subir a main para actualizar el sitio.
