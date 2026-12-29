# 00 — Índice de tareas técnicas SEO (sin aprobación de cliente)

Todas las tareas son ejecutables por el owner sin tocar copy visible del sitio
(lo que depende del cliente está en `indexCEO.md` Tabla 1, fuera de este set).

| # | Tarea | Money | Time | Effort | Impacto (0–10) | Depende de | Estado |
|---|---|---|---|---|---|---|---|
| 01 | [Search Console + Bing](01-search-console-bing.md) | $0 | 30–45 min | **S** | **8** | — | ✅ 2026-12-29 |
| 02 | [Security headers](02-security-headers.md) | $0 | 1–2 h | **S** | 1 | acceso Cloudflare | ⬜ |
| 03 | [og:image 1200×630](03-og-image.md) | $0–75 | 30–60 min | **S** | 2 | asset de imagen | ⬜ |
| 04 | [Performance: WebP + cache](04-performance-images.md) | $0 | 2–3 h | **M** | **7** | — | 🔄 2026-12-29 WebP live; falta CF rule + PSI |
| 05 | [Google Business Profile](05-google-business-profile.md) | $0 | 1–2 h + espera 1–4 sem | **M** | **10** | teléfono/correo verificación | 🔄 esperando verificación |
| 06 | [Reseñas + citas NAP](06-reviews-citations.md) | $0 | 1–2 h + ongoing | **S** | **9** | tarea 05 | ⬜ |
| 07 | [Validación rich results](07-rich-results-validation.md) | $0 | 15–30 min | **S** | 3 | — (mejor tras 01) | 🔄 AC 1–2 ✅ · AC 4 post-indexación |

**Totales:** $0–75 (solo opcional diseñador en 03) · ~6–10 h activas repartidas.
**Escala effort:** S < 1 h · M 1–4 h · L 1–2 días · XL > 2 días / proceso multi-semana.
**Impacto (0–10):** cuánto mejoraría el SEO / la visibilidad local al completarla
(juicio propio según la rúbrica de `seo-rank.md` + factores del local pack):
- **10** GBP (05) y **9** reseñas + citas (06) = palancas principales del negocio
  local (mapa / local pack); 06 está bloqueada hasta que 05 verifique.
- **8** GSC/Bing (01) = base de indexación y datos de búsqueda; **7** WebP (04) =
  Core Web Vitals (señal mobile) + UX/conversión (−60% peso de imágenes).
- **3** validación rich results (07) = seguro anti-regresiones (no mueve ranking
  por sí sola); **2** og:image (03) y **1** headers (02) = higiene / CTR al
  compartir, sin efecto directo en ranking.
- No incluye el copy pendiente del cliente (indexCEO.md Tabla 1) — ese frente
  puede valer más que varias de estas tareas cuando se apruebe.

## Orden recomendado

1. **01** — GSC/Bing (que Google empiece a rastrear ya; el sitio ya está deployed).
2. **05** — GBP (arrancar YA: la verificación tiene la espera más larga, 1–4 semanas).
3. **07** — validación rich results (quick win, 15 min, confirma que el JSON-LD está bien).
4. **04** — performance WebP (mayor impacto técnico restante: −60% peso de imágenes).
5. **03** — og:image dedicada (mejora shares; necesita decisión de asset).
6. **02** — headers de seguridad (higiene; no mueve ranking directamente).
7. **06** — reseñas + citas (requiere GBP verificado de la tarea 05).

## Reglas del set

- Money = costo monetario directo (herramientas/diseño). Todo lo demás es tiempo.
- Ninguna tarea toca texto visible del sitio (H1, copy, marcas) — eso espera al cliente.
- Cambios en `deploy/` siguen el flujo: editar → commit → push a `main` → webhook deploy.
- Marcar Estado: ⬜ pendiente / 🔄 en progreso / ✅ hecho (con fecha).
