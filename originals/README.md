# originals/ — Backup de imágenes originales (NO se despliega)

Carpeta creada 2026-12-29 por orden del owner: las imágenes originales viven
aquí (fuera de `deploy/`, que es lo único publicado) y en `deploy/` solo
existen las versiones optimizadas para web (ver `tasks/04-performance-images.md`).

## Contenido

| Archivo | Estado en deploy/ |
|---|---|
| `assets/img/equipos/*` (15, JPEG/PNG originales) | Versiones `.webp` q80 (máx 1200px) |
| `assets/img/maquinarias.jpg` | JPG recomprimido (og:image/twitter:image) + `.webp` (img visible) |
| `assets/img/logo.png` | Copia intacta (6.8 KB, ya óptimo; lo usa header/footer/JSON-LD) |
| `assets/img/pwa-icon-192.png`, `pwa-icon-512.png` | Optimizadas lossless (las usa site.webmanifest) |
| `assets/img/hero-bg.png` | **NO está en deploy** — dead asset (fondo comentado en styles.css:181). Si algún día se re-habilita (cambio visual → aprobación de cliente), regenerar en WebP |
| `assets/img/oldlogo.png`, `old-logo-footer.png` | **NO están en deploy** — logos viejos sin referencias |
| `favicon.ico` | Copia de respaldo (la de deploy/ no se toca: formato ICO funcional) |

## Reglas

- Editar un original aquí → regenerar la versión web con `.imgtools/optimize.cjs`
  (`node .imgtools/optimize.cjs`) → verificar visualmente → commit.
- Imágenes nuevas del catálogo: entrar directo como WebP ≤200KB, ≤1200px,
  con alt descriptivo en español (marca + modelo + condición). Guardar copia
  también aquí.
- Esta carpeta NO se publica: el deploy solo sirve `deploy/`.