# ChartKids — calendario de redes sociales 2027

Esta carpeta es **solo para las redes sociales**: está separada del sitio para que una
automatización (Buffer, Make, Zapier, Meta Business Suite, Later…) lea únicamente estos
archivos sin tocar nada de la página web. Google no la indexa (`robots.txt`).

## Qué hay aquí

| Archivo | Qué es |
|---|---|
| `posts-2027.csv` | El calendario en formato hoja de cálculo (Excel, Google Sheets, Buffer, Make). |
| `posts-2027.json` | El mismo calendario para automatizaciones por código o webhooks. |
| `images/<id>-es.jpg`, `images/<id>-en.jpg` | Una imagen cuadrada 1080×1080 por post **en cada idioma**. |
| `build-social.js` | Genera todo lo anterior (no hace falta tocarlo). |
| `template.html` | El diseño de las imágenes. |

## Calendario

- **Lunes 9:00** (hora de Ciudad de México): la **Actividad de la semana**, con su día especial
  (Reyes, Día del Niño, Día de las Madres, Día de Muertos, Navidad…). Sale de `js/actividades-2027.js`,
  la misma lista que muestra la página `actividad-semana.html`.
- **Jueves 18:00**: una **función de ChartKids con un ejemplo de uso** (charts con IA, juegos,
  fichas, cuentos, recordatorio, mesada…).
- Del **30 de noviembre de 2026 al 30 de diciembre de 2027**: 114 posts.

## Columnas

| Columna | Uso |
|---|---|
| `id` | Identificador único (`act-2027-01-04`, `app-2027-01-07`). También es el nombre de la imagen. |
| `date`, `time`, `timezone` | Cuándo publicar. |
| `type` | `actividad` o `app`. |
| `platforms` | Redes sugeridas: instagram, facebook, x. |
| `title_es`, `title_en` | Título corto del post en español e inglés. |
| `caption_long_es`, `caption_long_en` | Texto completo con hashtags (Instagram y Facebook), en cada idioma. |
| `caption_long_bilingual` | Español y después inglés en un solo texto, para publicar una sola vez en cuentas bilingües. |
| `caption_short_es`, `caption_short_en` | Texto corto para X/Twitter (agrega el link al final; cabe en 280). |
| `link_es`, `link_en` | Enlace con UTM (`utm_source=social`); el de inglés abre la página en inglés. |
| `hashtags_es`, `hashtags_en` | Hashtags separados por espacio. |
| `image_es`, `image_en` | Ruta de la imagen en cada idioma. |
| `alt_text_es`, `alt_text_en` | Texto alternativo de la imagen (accesibilidad). |

**Todo va siempre en español e inglés.** Puedes publicar cada idioma por separado o usar
`caption_long_bilingual` con la imagen en español.

## Cómo conectarlo (ejemplos)

- **Buffer / Later / Metricool:** importa `posts-2027.csv` con su opción de carga masiva y sube la
  carpeta `images/`.
- **Make o Zapier:** usa como disparador una fila de `posts-2027.csv` (Google Sheets) o la URL pública
  `https://www.chartkids.com/social/posts-2027.json`; las imágenes están en
  `https://www.chartkids.com/social/images/<id>-es.jpg` y `<id>-en.jpg`.
- **Meta Business Suite:** programa cada post copiando `caption_long_es` / `caption_long_en` (o `caption_long_bilingual`) y subiendo la imagen.

## Regenerar (si cambian las actividades o los textos)

Con el sitio servido en `http://127.0.0.1:8090`:

```
node social/build-social.js                  # calendario + imágenes que falten
node social/build-social.js --force-images   # rehacer todas las imágenes
node social/build-social.js --no-images      # solo el calendario
```
