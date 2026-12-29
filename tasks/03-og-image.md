# 03 — og:image dedicada 1200×630

**Money cost:** $0 DIY (Canva/Figma free) · opcional $20–75 diseñador freelance (Fiverr/Workana)
**Time estimate:** 30–60 min (DIY) · 1–3 días si se delega
**Effort:** S
**Depende de:** decisión de asset (abaajo); logo.png ya existe en el repo
**Aprobación de cliente:** NO requerida para la imagen técnica itself, PERO si la
card lleva texto/branding nuevo, vale la pena una vista del cliente (es "casi
visible" — se ve al compartir el link en WhatsApp).

## Contexto

Hoy `og:image` y `twitter:image` reutilizan `assets/img/maquinarias.jpg`
(600×400, 216KB, HTTP 200 ✔). Funciona, pero no es óptimo:

- Facebook/LinkedIn/Twitter/X prefieren **1200×630** (relación 1.91:1).
- 600×400 es 3:2 → se recorta feo en las cards.
- Algunos crawlers rechazan imágenes <600px de ancho; estamos justo en el límite.
- Al compartir en WhatsApp/FB el preview se ve genérico (una foto de máquinas sin
  branding ni propuesta de valor).

## Steps

1. **Decidir el asset** (ver Decisions): card branded vs foto real vs crop.
2. Crear/editar a **1200×630 px**:
   - Card branded (recomendada): fondo foto de maquinaria o color de marca,
     logo MultiMAQ, texto corto "Maquinaria nueva, seminueva y usada",
     phone/WhatsApp +51 943 510 954, "multimaqperu.com".
   - Texto grande y legible en móvil (las cards se ven en ~300px de ancho).
3. Exportar **JPG quality 80–85** (< 300KB ideal; límite Twitter 5MB, FB OK con MBs).
4. Subir a `deploy/assets/img/og-image.jpg` (commit + push → deploy).
5. Actualizar en `deploy/index.html` (2 tags):
   - `<meta property="og:image" content="https://multimaqperu.com/assets/img/og-image.jpg">`
   - `<meta name="twitter:image" ...>` igual.
   - (Opcional: `og:image:width` 1200, `og:image:height` 630, `og:image:alt`.)
6. **Verificar**:
   - Facebook: https://developers.facebook.com/tools/debug/ → pegar URL → "Scrape Again".
   - Twitter/X: https://cards-dev.twitter.com/validator (o compartirse a sí mismo).
   - WhatsApp: mandarse el link y ver el preview.
   - LinkedIn: https://www.linkedin.com/post-inspector/

## Decisions

- **Opción A — Card branded** (logo + texto + foto de fondo): la más profesional
  y consistente. $0 con Canva. **Recomendada.**
- **Opción B — Crop de maquinarias.jpg a 1.91:1**: 5 min, pero fuente 600×400
  → upscale a 1200×630 se ve borroso. Solo como parche temporal.
- **Opción C — Foto real en alta resolución** (pedir al cliente fotos de 1200px+
  de excavadoras/cargadoras propias) + overlay de logo: la mejor si existe foto
  buena. Depende de cliente → no bloquea la tarea (se puede partir: A ahora, C después).
- **Formato**: JPG (no PNG — el PNG de 1200×630 pesaría 3–5x más sin beneficio).
- **Delegar o DIY**: si el owner no quiere diseñar, $20–75 en Fiverr/Workana
  resuelve en 24–72 h con revisión incluida.

## Acceptance criteria

- [ ] `deploy/assets/img/og-image.jpg` existe, 1200×630, < 300KB
- [ ] og:image + twitter:image apuntan a la nueva imagen (URL absoluta)
- [ ] FB Debugger y LinkedIn Post Inspector muestran la card correcta sin errores
- [ ] Preview en WhatsApp se ve bien (texto legible)
- [ ] Push a main + webhook deploy confirmado (re-verificar live tras deploy)

## Notas

- Si se cambia la imagen otra vez, hacer "Scrape Again" en FB debugger o el cache
  viejo queda horas/días.
- Mantener coherencia: la card debe decir lo mismo que el title (nueva/seminueva/
  usada + Perú) — sin marcas de terceros (riesgo legal ya acordado).
