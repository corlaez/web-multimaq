# 02 — Security headers (HSTS, X-Frame, CSP, etc.)

**Money cost:** $0 (Cloudflare free tier alcanza)
**Time estimate:** 1–2 h (CSP en modo report-only puede extenderse ~1 semana de monitoreo)
**Effort:** S
**Depende de:** acceso al dashboard de Cloudflare de la zona `multimaqperu.com`
**Aprobación de cliente:** no requerida

## Contexto

Headers actuales en el live: solo `x-content-type-options: nosniff` (lo pone el
origin) + cookies de Cloudflare. Faltan HSTS, X-Frame-Options/frame-ancestors,
Referrer-Policy, Permissions-Policy y CSP. El origin está detrás de Cloudflare
(header `rndr-id` sugiere Render.com como host) — la ruta práctica es inyectar
headers desde Cloudflare (Transform Rules), sin redeploy.

**Nota honesta:** estos headers no son ranking factor directo de Google (HTTPS sí
lo es, y ya se tiene). Es higiene/credibilidad (calidad SSL Labs, señales de
confianza, protección clickjacking/MIME). Barato, se hace una vez.

## Steps

### Ruta A — Cloudflare (recomendada, sin deploy)

1. **HSTS**: Cloudflare → SSL/TLS → Edge Certificates → "HTTP Strict Transport
   Security (HSTS)" → Enable. Max-Age 6 meses, includeSubDomains ON, **preload OFF**
   (ver Decisions).
2. **Transform Rules**: Rules → Transform Rules → "Modify Response Header" →
   crear regla para todos los responses HTML:
   - `x-frame-options: SAMEORIGIN`
   - `referrer-policy: strict-origin-when-cross-origin`
   - `permissions-policy: camera=(), microphone=(), geolocation=()`
   - `x-content-type-options: nosniff` (por redundancia, ya viene del origin)
3. **CSP en report-only** (primera semana): agregar header
   `content-security-policy-report-only` con política mínima:
   `default-src 'self'; img-src 'self' data:; script-src 'self'; style-src 'self' 'unsafe-inline'; form-action 'self' https://api.web3forms.com; connect-src 'self' https://api.web3forms.com; frame-ancestors 'self'`
   - `style-src 'unsafe-inline'` es necesario porque el HTML usa atributos
     `style="..."` (ej. `font-size: x-large` en los H3 del catálogo).
   - `form-action`/`connect-src` deben permitir `api.web3forms.com` o el
     formulario de contacto se rompe.
4. Monitorear violations 5–7 días (Cloudflare no tiene reporte CSP nativo barato;
   alternativa: revisar console del navegador en sesión normal + probar el form).
5. Si 0 violations relevantes → cambiar a `Content-Security-Policy` (enforce).

### Ruta B — origin (solo si se migra de Cloudflare)

Render static sites no soporta `_headers` (eso es de Netlify). Si el host cambia a
Netlify/Vercel, mover headers a `_headers` / `vercel.json` y quitar las Transform
Rules para no duplicar.

## Decisions

- **HSTS preload flag**: OFF por ahora. Preload es semi-permanente (requiere que
  TODOS subdominios future sirvan HTTPS; si algún día se agrega `test.multimaq...`
  sin HTTPS, queda en la lista negra de Chrome hasta removal request). Con
  `includeSubDomains` + max-age 6 meses basta.
- **CSP enforce vs report-only** → report-first. El sitio tiene inline styles y
  el form externo (Web3Forms); una CSP rota rompe el formulario de contacto =
  pérdida de leads. Nunca enforce de primera.
- **X-Frame-Options vs frame-ancestors**: poner ambos (SAMEORIGIN / 'self') —
  X-FO para browsers viejos, frame-ancestors es el estándar moderno.
- **¿Dónde inyectar** → Cloudflare Transform Rules (no toca el repo, no requiere
  deploy, reversible en un clic).

## Acceptance criteria

- [ ] `curl -sI https://multimaqperu.com/` muestra: strict-transport-security,
      x-frame-options, referrer-policy, permissions-policy, content-security-policy
- [ ] SSL Labs (ssllabs.com/ssltest) grade A o A+
- [ ] Formulario de contacto sigue funcionando (envío de prueba real)
- [ ] HSTS activo en Chrome (visitar http:// → redirige a https://)
- [ ] 0 violations CSP relevantes tras 1 semana → pasar a enforce

## Riesgos / rollback

- CSP mal configurada puede romper el form o el CSS → por eso report-only primero.
- Rollback: deshabilitar la Transform Rule en Cloudflare (inmediato, sin deploy).
