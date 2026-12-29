# 04 — Performance: WebP + preload + cache de assets

**Money cost:** $0 (cwebp / ImageMagick / Squoosh son gratis; NO se necesita Cloudflare Polish ~$20/mes)
**Time estimate:** 2–3 h
**Effort:** M
**Depende de:** —
**Aprobación de cliente:** no requerida (no toca copy visible)

## Contexto (medido 2026-12-29)

- `deploy/assets/img/equipos/`: **15 imágenes = 3.6MB** (avg ~240KB), todas con
  `loading="lazy"` ✔ y `alt` ✔ — pero en JPEG/PNG, formato pesado.
- `maquinarias.jpg`: 216KB, referida 3 veces (og:image, twitter:image, img visible).
- `hero-bg.png` (393KB): **está comentado en styles.css:181 → NO se carga**. Es un
  dead asset (correcto lo observado antes: no es peso de página, es peso de repo).
- sw.js: **sin lista de precache** (solo runtime cache-first) → renombrar/convertir
  imágenes NO requiere bump de `SITE_CACHE_VERSION` para correctness.
- Origin sirve `cache-control: public, max-age=0, s-maxage=300` → Cloudflare revalida
  cada 5 min; para assets inmutables es un TTL bajo (aunque el SW ya cachea en el browser).

**Ganancia esperada:** 3.6MB → ~1.1–1.3MB en WebP (−65%) = ~2.3MB menos por visita
que scrollea el catálogo. LCP/mejora de Mobile PageSpeed.

## Steps

1. **Medir antes**: PageSpeed Insights (mobile) de https://multimaqperu.com/ →
   guardar score + métricas (LCP, peso total).
2. **Instalar herramienta** (elige una):
   - `cwebp` (paquete webp): `cwebp -q 80 entrada.jpeg -o salida.webp`
   - ImageMagick: `magick input.jpeg -quality 80 output.webp`
   - Sin CLI: Squoosh (squoosh.app) batch, o extensiones de VS Code.
3. **Convertir las 15 imágenes de `equipos/`** a WebP q78–82:
   - `a-excavadora-sobre-orugas.jpeg` → `.webp` (y los 14 restantes).
   - Verificar visualmente 2–3 (calidad texto/branding en las fotos).
4. **Actualizar `deploy/index.html`**: los 15 `src="assets/img/equipos/X.jpeg"` →
   `X.webp` (buscar/reemplazar con cuidado; mantener `alt` y `loading="lazy"`).
5. **Decidir hero-bg.png** (ver Decisions): borrarlo del repo o re-habilitarlo como
   WebP con preload.
6. **maquinarias.jpg**: dejar en JPG (og:image debe ser JPG/PNG para crawlers
   sociales; se usa 1 vez visible, lazy). Opcional: versión WebP solo para el img
   visible y mantener JPG para OG — marginal, skip si apura.
7. **Cache de assets en Cloudflare** (free plan soporta Cache Rules):
   - Regla: si URI Path empieza con `/assets/` → "Cache everything" / edge TTL 1 mes.
   - (Opcional origin: subir s-maxage, pero con la regla de Cloudflare basta.)
8. **Commit + push** → webhook deploy. Verificar live: imágenes cargan, sin 404s.
9. **Medir después**: mismo PageSpeed Insights → comparar. Bump opcional de SW a v4
   para purgar cachés viejas de browsers (no obligatorio: los archivos viejos ya
   no se piden).

## Decisions

- **WebP-only vs `<picture>` con fallback**: WebP-only. Soporte ~97%+ universal en
  2026 (iOS 14+, todo Android moderno). `<picture>` duplicaría markup y las 15 refs
  por poco beneficio. Si el cliente usa iPhone 6/7 viejo con iOS <14 (poco probable
  en 2026), fallback no justifica el costo.
- **Quality**: 78–82 para fotos (casi visualmente lossless). Probar 80 default.
- **hero-bg.png (dead asset)**:
  - Opción A (recomendada): **borrarlo** de `deploy/assets/img/` (git rm) — no se
    carga, solo ocupa repo/backup. Si algún día se re-habilita el hero background,
    se regenera en WebP (~80–120KB) con preload.
  - Opción B: re-habilitar hero bg en WebP + `<link rel="preload" as="image">` —
    eso SÍ es cambio visual (aparece imagen de fondo en el hero) → requiere
    aprobación de cliente → sacarlo del alcance técnico.
- **Filenames**: mantener mismo basename cambiando extensión (a-excavadora-…
  .jpeg → .webp) — los `alt` ya describen en español, no tocar.
- **¿Bump SW v4?** Opcional; los assets cambiados de nombre se re-piden solos.
  Hacerlo solo si se quiere limpiar caché huérfana de browsers que ya visitaron.

## Acceptance criteria

- [x] 15 archivos `.webp` en `deploy/assets/img/equipos/`, jpg/png viejos movidos a `originals/` (2026-12-29)
- [x] index.html: 15 src actualizados (+ `maquinarias.webp` visible), 0 refs rotas — verificado local y live (2026-12-29)
- [x] Peso catálogo: 3623.7 KB → **449.3 KB (−88%)** — meta ≤1.4MB superada con margen
- [x] hero-bg.png resuelto → movido a `originals/` (opción A modificada: backup del owner, no borrado del repo; NO se re-despliega)
- [ ] Cloudflare Cache Rule activa para /assets/* — **pendiente (dashboard del owner)**
- [ ] PageSpeed mobile mejora — **pendiente**: API PSI dio 429 (quota anónima agotada); medir manual en pagespeed.google.com y anotar antes/después en seo-rank.md
- [x] Deploy live verificado (2026-12-29): 16 refs `.webp` live, `200 image/webp`; URLs viejas = solo caché edge de CF (TTL 5 min), origin 404

## Notas

- No tocar `logo.png` ni `favicon.ico` (pequeños, ya optimizados por uso).
- Si se agrega una imagen nueva al catálogo en el futuro: WebP desde el origen,
  ≤200KB, con alt descriptivo en español (marca + modelo + condición).

---

## Ejecución — 2026-12-29 (lado repo: completo)

**Política `originals/` (orden del owner):** todas las imágenes originales se
movieron fuera de `deploy/` con `git mv` (historial preservado) a `originals/`;
en `deploy/` solo viven las versiones optimizadas. Sirve de backup y fuente de
regeneración. Detalle en `originals/README.md`.

**Herramienta:** `sharp` (Node) en `.imgtools/` (gitignoreado). Scripts:
`.imgtools/optimize.cjs` (conversión) y `.imgtools/qa.cjs` (QA de píxeles).
Regenerar: `node .imgtools/optimize.cjs`.

**Parámetros aplicados:**
- 15 imágenes de equipos → WebP q80 effort 6, máx 1200px de ancho sin ampliar.
- `maquinarias.jpg` (dual): JPG q82 mozjpeg (og:image/twitter:image deben ser
  JPG/PNG) + `maquinarias.webp` para el `<img>` visible (opción del step 6: hecha).
- `logo.png`, `pwa-icon-192/512.png`: solo lossless, se conserva `min(original,
  optimizado)` — desviación menor de la nota "no tocar logo": no re-codifica con
  pérdida y nunca queda peor que el original. (logo 6.7→3.4 KB, pwa-512 31→14.5 KB.)
- Dead assets (`hero-bg.png`, `oldlogo.png`, `old-logo-footer.png`): solo en
  `originals/`, NO se re-despliegan.
- `favicon.ico`: intacto en deploy + copia de respaldo en `originals/`.

**QA:** inspección visual no disponible en este entorno (el modelo no admite
imágenes) → QA objetivo por diferencia de píxeles contra el original
redimensionado igual: mean|diff| 0.42–2.21/255 en 4 muestras extremas → **OK**.
Pendiente: vistazo humano rápido al catálogo en el browser.

**SW:** sin bump a v4 (decisión): no hay lista de precache, las URLs renombradas
se re-piden solas y las entradas huérfanas de caché son inofensivas.

**Resultado:** catálogo 3623.7 → 449.3 KB (−88%); total `deploy/assets/img`
4447.6 → 695.1 KB (−84%). Live: `.webp` → `200 image/webp`; las URLs viejas
responden 200 solo por caché edge de Cloudflare (s-maxage=300, expira sola en
≤5 min; el origin devuelve 404 — probado con URL de case distinto).
Opcional: purgar caché de CF desde el dashboard.

**Pendiente (dueño):** Cloudflare Cache Rule `/assets/*` (step 7) + medición
manual PSI antes/después (steps 1 y 9 — la API anónima dio 429).
