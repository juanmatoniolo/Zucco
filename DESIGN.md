# Design

Dirección: **minimalista y fresca, estilo iPhone sin exagerar** (elegida el 2026-12-01; reemplazó a "Mesa de entradas"). Pantallas limpias, superficies gris claro, listas agrupadas como Ajustes de iOS, fotos ilustrativas y verde de marca para la acción.

## Color

Estrategia: neutros claros con un acento de marca. El verde ocupa acciones, foco, estado marcado y el cierre de contacto.

| Token | Valor | Uso | Contraste sobre blanco |
|---|---|---|---|
| `--papel` | #ffffff | Fondo | |
| `--gris-1` | #f9f9f9 | Secciones alternas, listas agrupadas, pie | |
| `--gris-2` | #f1f1f1 | Botón secundario, fondo de foto cargando | |
| `--linea` | #e0e0e0 | Separadores y bordes de tarjeta | decorativo |
| `--texto` | #202124 | Texto principal | 16,1 |
| `--texto-2` | #555555 | Texto secundario, rótulos | 7,5 |
| `--tinta-fuerte` | #2e6b3c | Acción principal, enlaces, foco, marcado, cierre | 6,4 |
| `--tinta` | #3f6344 | Variante oscura del verde | 6,8 |
| `--marca` | #609162 | Bordes de campos (3:1 para controles), viñetas | 3,7 |
| `--fondo-suave` | #eef9f0 | Opción marcada, números de pasos | decorativo |
| `--linea-suave` | #cfe8d1 | Selección de texto, halo de foco en campos, texto sobre verde | |
| `--whatsapp` | #25d366 | Botón de WhatsApp, siempre con texto `--texto` (8,1) | |

Texto blanco solo sobre `--tinta-fuerte` o sobre la foto de portada con su degradado oscuro.

## Tipografía

- Fuente del sistema: `-apple-system`, SF Pro en Apple, Segoe UI en Windows, Roboto en Android. Sin fuentes descargadas.
- Cuerpo 17 px (1.0625rem), interlineado 1,55, medida máxima 66 caracteres.
- h1 `clamp(2.375rem, 1.6rem + 4vw, 4.25rem)` peso 700, espaciado -0.035em; h2 `clamp(1.75rem, 1.35rem + 1.8vw, 2.5rem)`; h3 19 px peso 600.
- Rótulos en minúscula, 15 px, peso 600, gris. Sin mayúsculas espaciadas.

## Espacio y forma

- Base 4 px: 4, 8, 12, 16, 24, 32, 48, 64, 96.
- Radios: campos 12 px, botones 14 px, tarjetas 20 px, bloques grandes 28 px. Píldora (999px) en los botones circulares de la barra.
- Sombra suave solo en tarjetas que flotan: `0 1px 2px / 4%` + `0 8px 24px / 6%`.
- Barras superior e inferior translúcidas con `backdrop-filter: saturate(180%) blur(20px)` y respaldo opaco.
- Áreas táctiles de 44 px como mínimo.

## Componentes

- **Opción de consulta:** fila tipo iOS con mosaico de ícono (44 px, radio 12, fondo `--fondo-suave`, ícono Lucide verde), texto y círculo de check. Marcada: borde verde de 2 px, fondo `--fondo-suave`, mosaico verde lleno con ícono blanco, check relleno.
- **Lista agrupada:** tarjeta gris con filas separadas por línea; chevrón a la derecha cuando la fila navega.
- **Botones:** principal verde, WhatsApp verde claro con texto oscuro, secundario gris con texto verde. Escala 0,97 al presionar.
- **Campos:** relleno gris, borde `--marca`, foco blanco con borde verde y halo `--linea-suave`.
- **Portada:** foto de Themis. Celular y tablet: foto arriba (alto acotado al 55 % de la pantalla, para el celular horizontal) y texto abajo sobre blanco. Desde 1152 px: foto a todo el ancho y texto oscuro a la derecha, sobre el fondo claro de la imagen y un velo suave.
- **Ícono de área:** mosaico verde (44 a 64 px según el ancho), radio 16, ícono blanco, al costado del h1 de cada página de servicio y alineado con su primera línea.
- **Cierre:** tarjeta verde redondeada (28 px) dentro del contenedor.

## Imágenes e íconos

Una sola foto: Themis en la portada (CC0, origen en `docs/imagenes.md`), servida por `next/image` en AVIF/WebP con calidad 85. Las áreas usan íconos SVG de Lucide con trazo 1,75; nada de fotos de stock.

## Movimiento

- 160 a 240 ms con `cubic-bezier(0.22, 1, 0.36, 1)`; solo transform, opacity, filter y sombras.
- Portada: el texto sube 12 px al cargar; la foto no se anima porque es el LCP.
- Secciones: aparecen al entrar en pantalla con `animation-timeline: view()`, solo donde está soportado.
- Opciones: se elevan 2 px y el mosaico crece 6 % al pasar el cursor.
- Todo se apaga con `prefers-reduced-motion`.

## Foco y accesibilidad

- Foco visible: contorno de 3 px `--tinta-fuerte` con separación de 2 px; dentro de listas recortadas, hacia adentro.
- Contraste AA en todo texto. El estado nunca depende solo del color: check relleno, borde más grueso.

## Panel /adm (Operate)

Mismos tokens, sin fotos ni efectos. Solapas con subrayado verde, tarjetas de mensaje con borde fino, acciones de 44 px, confirmación con `<dialog>` nativo.

## Íconos

- Pestaña del navegador: logo verde sin fondo. `icon.svg` cambia según el modo del navegador: #2e6b3c en claro y #7cbf80 en oscuro. `favicon.ico` (16, 32, 48) e `icon1.png` de respaldo en #609162.
- Apple (180 px) y PWA (192, 512 y maskable): logo blanco sobre #202124. iOS y Android rellenan de negro los íconos transparentes, por eso estos llevan fondo.
- La imagen para compartir en redes sigue en verde.
