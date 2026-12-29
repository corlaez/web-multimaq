# 01 — Google Search Console + Bing Webmaster

**Money cost:** $0 (ambas herramientas son gratis)
**Time estimate:** 30–45 min
**Effort:** S
**Depende de:** — (sitio ya deployed en https://multimaqperu.com/)
**Aprobación de cliente:** no requerida

## Contexto

El sitio ya está en vivo con el SEO técnico completo (canonical, JSON-LD, robots,
sitemap). Sin Search Console, Google tarda semanas/meses en descubrir los cambios
por sí solo. Con GSC: indexación en días + reportes de cobertura/errores.

## Steps

1. **GSC — agregar propiedad** (https://search.google.com/search-console):
   - Elegir **Domain property** `multimaqperu.com` (cubre http/https, www y apex).
   - Google da un registro TXT → agregarlo en Cloudflare (DNS del dominio) → Verify.
   - Si no hay acceso DNS: alternativa URL-prefix `https://multimaqperu.com/`
     (verificación por HTML meta tag — va en index.html, eso SÍ sería cambio visible
     mínimo; por eso se prefiere Domain property por DNS).
2. **Enviar sitemap**: propiedad → Sitemaps → `https://multimaqperu.com/sitemap.xml`.
   Debe quedar en estado "Éxito".
3. **Solicitar indexación**: URL Inspection → pegar `https://multimaqperu.com/`
   → "Request indexing". Repetir si aparece la versión www.
4. **Bing Webmaster** (https://www.bing.com/webmasters):
   - Add site → opción más rápida: "Import from Google Search Console" (usa la
     verificación ya hecha) o verificación por DNS TXT (mismo registro en Cloudflare).
   - Enviar el mismo sitemap.
5. **Rutina semanal (5 min)**: revisar Coverage (Errores/Advertencias),
   Enhanced/Enhancements y Performance (clicks/impressions para queries de maquinaria).

## Decisions

- **Domain vs URL-prefix property** → Domain (una sola cobertura de todas las
  variantes; requiere agregar TXT en Cloudflare, que ya tenemos).
- **Incluir Bing?** → Sí. ~3–5% del tráfico web en Perú y setup de 5 min
  (además Bing alimenta a DuckDuckGo y ChatGPT search via index).
- **Verificación por meta tag vs DNS** → DNS (no toca el HTML del sitio).

## Acceptance criteria

- [ ] GSC Domain property verificada ✔
- [ ] Sitemap enviado, estado "Éxito", 1 URL discoverable
- [ ] Indexación solicitada de la URL principal
- [ ] Bing Webmaster vinculado + sitemap enviado
- [ ] A la semana: 0 errores en Coverage, impresiones empezando a contar

## Notas

- El sitemap actual tiene 1 URL (single-page site). Cuando existan páginas de
  categoría (`/repuestos`, `/attachments`, `/excavadoras-usadas`), agregarlas al
  sitemap y reenviar.
- Guardar accesos (GSC/Bing) en el password manager del negocio — son propiedad
  de la empresa, no personal.
