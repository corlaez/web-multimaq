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

- [ ] 15 archivos `.webp` en `deploy/assets/img/equipos/`, jpg/png viejos borrados
- [ ] index.html: 15 src actualizados, 0 referencias rotas (revisar consola del browser)
- [ ] Peso catálogo: ~3.6MB → ≤1.4MB (`du -sh` antes/después)
- [ ] hero-bg.png resuelto (borrado o decision documentada)
- [ ] Cloudflare Cache Rule activa para /assets/*
- [ ] PageSpeed mobile mejora (anotar antes/después en seo-rank.md)
- [ ] Deploy live verificado (imágenes cargan en producción)

## Notas

- No tocar `logo.png` ni `favicon.ico` (pequeños, ya optimizados por uso).
- Si se agrega una imagen nueva al catálogo en el futuro: WebP desde el origen,
  ≤200KB, con alt descriptivo en español (marca + modelo + condición).
