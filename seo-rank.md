# seo-rank.md — Ranking SEO de multimaqperu.com

Comparativo del estado del sitio. Fecha de auditoría: 2026-12-29 04:31 UTC.

---

## BASELINE — sitio EN VIVO antes del deploy (commit c6fee27 sin pushear)

**Ranking global: 33/100 — grade D (débil)**

| Categoría | Peso | Puntos | Detalle |
|---|---|---|---|
| Rastreabilidad e indexación | 20 | 7 | ✘ robots.txt apunta sitemap a `multiply.corlaez.com` (plantilla); ✘ sin canonical; △ sitemap lastmod 2026-06-08 (rancio); ✔ www→apex 301; ✔ HTTPS |
| On-page (title/desc/H1/headings) | 25 | 9 | ✘ title viejo sin keywords ni geo ("MultiMAQ Perú — Maquinaria, Equipos y Alquiler"); ✘ meta description vieja con Bedrock; △ H1 "Maquinaria pesada de clase mundial" sin keywords/geo; ✔ estructura H2(6)/H3(21); ✔ lang/charset/viewport |
| Datos estructurados (JSON-LD) | 15 | 0 | ✘ ausente por completo (sin LocalBusiness, geo, horario) |
| Social / compartir (OG, Twitter) | 10 | 0 | ✘ 0 tags OG, 0 tags Twitter — al compartir el link no hay imagen ni título attractive |
| Técnica / rendimiento | 15 | 11 | ✔ HTTP/2 + HTTP/3, Cloudflare, TTFB 0.3s, 23/24 imgs lazy, 24/24 imgs con alt, SW network-first (bug formulario ya resuelto en vivo), manifest; △ sin headers de seguridad (HSTS/X-Frame/CSP) |
| Calidad de contenido | 15 | 6 | △ ~226 palabras visibles (thin); ✘ typo "construccion"; ✘ footer incompleto (sin año/empresa); ✘ 4 refs a Bedrock (riesgo legal Indecopi); △ secciones Alquiler/Attachments valiosas comentadas |

### Fortalezas del baseline
- Infraestructura sólida: Cloudflare, HTTP/3, redirect www, todos los `alt`, lazy loading.
- Formulario Web3Forms con honeypot operativo; SW ya en network-first para HTML.
- Estructura de headings presente (6 H2, 21 H3).

### Debilidades críticas del baseline
1. Sin JSON-LD → sin panel de conocimiento, sin rich results de negocio local.
2. robots.txt roto → Google no encuentra el sitemap.
3. Sin canonical ni OG/Twitter → shares sin imagen, riesgo de duplicados.
4. Title/description/H1 sin keywords ni geo → invisible para "maquinaria usada Perú".
5. Bedrock en metadata + typo + footer incompleto → calidad/riesgo.

---

## PROYECCIÓN — después del push (commits c76700f + c6fee27)

**Ranking proyectado: ~79/100 — grade C+/B-**

Lo que el push corrige: canonical ✔, robots ✔, sitemap lastmod ✔, JSON-LD completo (LocalBusiness + geo + address + openingHours Mo-Fr 08:00-17:00 + sameAs) ✔, OG/Twitter/Cards ✔, title 59 chars con keywords+geo ✔, meta description 111 chars ✔, Bedrock eliminado ✔, typo ✔, footer ✔, SW v3 ✔.

Lo que NO entra (pendiente aprobación del cliente — ver indexCEO.md Tabla 1):
- H1/subtítulo con keywords (sigue "Maquinaria pesada de clase mundial") → on-page se queda en ~16/25.
- Copy del catálogo, marcas, equipos, secciones Alquiler/Attachments.
- Contenido thin (~226 palabras) sigue sin tocar.

| Categoría | Baseline | Proyectado |
|---|---|---|
| Rastreabilidad (20) | 7 | 18 |
| On-page (25) | 9 | 16 |
| Datos estructurados (15) | 0 | 15 |
| Social (10) | 0 | 9 |
| Técnica (15) | 11 | 12 |
| Contenido (15) | 6 | 9 |
| **Total (100)** | **33 (D)** | **~79 (C+/B-)** |

## POST-DEPLOY — estado en vivo auditado 2026-12-29 ~04:40 UTC (commit 29372ea)

**Ranking post-deploy: 82/100 — grade B-**  (baseline 33 → **+49 puntos**, D → B-)

Verificado en vivo: title/desc nuevos ✔, canonical ✔, robots sitemap corregido ✔,
sitemap lastmod 2026-12-28 ✔, JSON-LD LocalBusiness completo (geo, address,
openingHours Mo-Fr 08:00-17:00, sameAs, image) ✔, 7 OG + 4 Twitter tags ✔,
og:image `maquinarias.jpg` HTTP 200 ✔, SW v3 ✔, 0 refs Bedrock ✔, 0 typos ✔,
footer completo ✔, 24/24 imgs con alt ✔.

| Categoría | Baseline | Proyectado | **Real post-deploy** | Δ |
|---|---|---|---|---|
| Rastreabilidad (20) | 7 | 18 | **19** | +12 |
| On-page (25) | 9 | 16 | **17** | +8 |
| Datos estructurados (15) | 0 | 15 | **15** | +15 |
| Social (10) | 0 | 9 | **9** | +9 |
| Técnica (15) | 11 | 12 | **12** | +1 |
| Contenido (15) | 6 | 9 | **10** | +4 |
| **Total (100)** | **33 (D)** | ~79 | **82 (B-)** | **+49** |

Lo que frenó la nota máxima (todo pendiente de aprobación del cliente, no técnico):
- H1 sigue "Maquinaria pesada de clase mundial" (on-page 17/25; con H1 nuevo → ~22).
- ~242 palabras visibles (thin) y secciones Alquiler/Attachments comentadas (contenido 10/15).
- og:image 600×400 en vez de 1200×630 (social 9/10).
- Sin headers de seguridad HSTS/X-Frame/CSP (técnica 12/15 — esto SÍ es técnico, ver abajo).

### Próximas tareas técnicas (sin aprobación de cliente)

1. **Google Search Console + Bing Webmaster**: verificar dominio, enviar sitemap,
   "Solicitar indexación" de la URL principal. (acción del usuario, ~15 min)
2. **Headers de seguridad** (vía Cloudflare o render.yaml): HSTS,
   X-Frame-Options, Referrer-Policy, Permissions-Policy, CSP básica.
3. **og:image dedicada 1200×630** (asset de diseño; hoy se reutiliza maquinarias.jpg 600×400).
4. **Rendimiento**: revisar peso de `hero-bg.png`, convertir imágenes del catálogo a
   WebP, `preload` de la hero, subir `s-maxage` de assets estáticos (hoy 300s).
5. **Google Business Profile** (ver abajo — la pieza clave para "salir como negocio").
6. **Reseñas de Google + citas NAP consistentes** (directorios, redes) tras tener GBP.
7. Tras indexación: validar con *Rich Results Test* de Google (LocalBusiness).

### ¿Esto basta para "salir como negocio" (mapa / panel de conocimiento / local pack)?

**No, todavía.** El JSON-LD hace que Google *entienda* que el sitio es un negocio
local, pero para *aparecer* en mapa/local pack/panel de conocimiento falta:

1. **Google Business Profile** (business.google.com) verificado — es el requisito
   principal para el local pack y el panel de conocimiento. Categoría correcta,
   horario Mo-Fr 08:00-17:00, fotos, dirección Av. Del Aire 529.
2. **Reseñas de Google** — factor de ranking local decisivo; pedir a clientes reales.
3. **Citas NAP consistentes** (mismo Nombre-Dirección-Teléfono en directorios y redes;
   el `sameAs` de LinkedIn ya ayuda).
4. Tiempo: indexación del sitio = días; GBP verificado = semanas; panel de
   conocimiento = meses (consolidación de entidad).

---

## VALIDACIONES — structured data (2026-12-29)

- **Rich Results Test** (URL live) + **validator.schema.org**: ejecutados por el
  owner → AC 1–2 de la tarea 07 cumplidos (LocalBusiness detectado, 0 errors
  según reporte; detalles/advertencias exactas: por anotar).
- **Pendiente**: AC 4 — re-check en GSC post-indexación (~1–2 semanas tras la
  tarea 01) y captura en esta sección.

---

## PERFORMANCE — imágenes del catálogo (2026-12-29, task 04)

- **Catálogo equipos:** 3623.7 KB → **449.3 KB (−88%)** en WebP q80 (meta ≤1.4MB).
- **Total `deploy/assets/img`:** 4447.6 KB → 695.1 KB (−84%).
- QA objetivo (diff de píxeles vs originales): 0.42–2.21/255 → sin pérdida visible.
- Originales respaldados fuera del deploy en `originals/` (orden del owner).
- Live verificado: `.webp` → `200 image/webp`; URLs viejas = solo caché edge de
  Cloudflare (TTL 5 min), origin 404.
- **PSI mobile:** API bloqueada (quota anónima 429) → medición manual pendiente
  (pagespeed.google.com). Técnica 12/15 podría subir a 13/15 al confirmar mejora
  de peso/CWV — el score NO se toca hasta medir.
- Pendiente además: Cloudflare Cache Rule para `/assets/*` (owner).

---

## Cómo se mide (rúbrica)

- **Rastreabilidad (20):** robots+sitemap, canonical, indexación, redirects, HTTPS.
- **On-page (25):** title, meta description, H1, jerarquía de headings, lang/charset.
- **Datos estructurados (15):** JSON-LD LocalBusiness completo (geo, address, hours, sameAs, image).
- **Social (10):** OG + Twitter Cards + imagen compartible adequada.
- **Técnica (15):** protocolo/CDN/velocidad, lazy/alt, service worker, headers de seguridad.
- **Contenido (15):** densidad de texto, typos, footer, riesgo legal (marcas de terceros), secciones activas.
