# Convocatoria · Estudiantes auxiliares (Pregrado, FCE)

Piezas gráficas para difundir las 7 convocatorias de estudiantes auxiliares de la Facultad de Ciencias Económicas, Universidad Nacional de Colombia (UiFCE). Basadas en las tres líneas gráficas de [ET-SantiExcelCorporativo](https://github.com/cdiazsu-source/ET-SantiExcelCorporativo).

- `index.html`: comparación de las tres opciones lado a lado (feed / historia). Cada opción es un carrusel: portada + convocatorias.
- `galeria.html`: galería con miniaturas de las 6 piezas.
- `piezas/propuesta-1-*.html`: línea **Hoja de cálculo** (azul noche, cuadrícula, Space Grotesk + JetBrains Mono).
- `piezas/propuesta-2-*.html`: línea **Azul institucional** (degradado azul, Ancizar Sans, amarillo y cian).
- `piezas/propuesta-3-*.html`: línea **Corporativo limpio** (hero azul + hoja blanca, Montserrat).
- `piezas/portada-*.html`: portada llamativa de cada línea (pieza 1 del carrusel) que invita a deslizar, con espacio para la mascota y para un QR.
- Cada propuesta en `feed` (1080 × 1350) e `historia` (1080 × 1920).
- `assets/`: logos UiFCE y banner institucional.

Las piezas HTML funcionan solas: ábrelas en el navegador (necesitan internet para las fuentes de Google Fonts).

## Editar los datos

Todos los textos están en `tools/data.mjs`. Después de editarlos, regenera las piezas:

```
npm run build
```

## Mascota y QR

Las portadas dejan dos espacios reservados (recuadros punteados). Para llenarlos, guarda los archivos en `assets/` y regenera con `npm run build`:

- `assets/mascota.png` (o `.webp` / `.svg`, idealmente con fondo transparente).
- `assets/qr.png` (o `.svg` / `.webp`).

## Exportar a PNG

```
npm install
npm run export       # PNG 1080 px de ancho en export/
npm run export:2x    # PNG al doble de resolución (2160 px)
node tools/export.mjs propuesta-3-feed   # solo una pieza
```

El script usa el Chromium de Playwright y, si no está descargado, Edge o Chrome instalados. También avisa si algún texto queda recortado o fuera del lienzo.
