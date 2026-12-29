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

## POST-DEPLOY — ranking del nuevo estado en vivo

_(pendiente: correr la misma auditoría después del push y pegar acá)_

---

## Cómo se mide (rúbrica)

- **Rastreabilidad (20):** robots+sitemap, canonical, indexación, redirects, HTTPS.
- **On-page (25):** title, meta description, H1, jerarquía de headings, lang/charset.
- **Datos estructurados (15):** JSON-LD LocalBusiness completo (geo, address, hours, sameAs, image).
- **Social (10):** OG + Twitter Cards + imagen compartible adequada.
- **Técnica (15):** protocolo/CDN/velocidad, lazy/alt, service worker, headers de seguridad.
- **Contenido (15):** densidad de texto, typos, footer, riesgo legal (marcas de terceros), secciones activas.
