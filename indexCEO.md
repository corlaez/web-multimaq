# indexCEO.md — Cambios pendientes · index.html

> Documento de trabajo, no se despliega. Dos tablas:
> **Tabla 1 = texto visible** (lo que se ve al abrir el sitio) → revisar con el cliente.
> **Tabla 2 = cambios invisibles/técnicos** (JSON-LD, meta tags, manifest, etc.) → registro, no requieren revisión del cliente.
>
> Marcadores buscables en el HTML: ver `ceo-markers.txt`.
> **Estados:** ⏳ pendiente aprobación · 🛑 en espera · ❓ requiere dato del cliente · ✅ aplicado

---

## Tabla 1 — Texto visible (revisar con el cliente)

| # | Zona | Actual | Propuesto | Estado |
|---|---|---|---|---|
| 1 | 2 · hero — H1 | Maquinaria pesada de clase mundial | Maquinaria nueva, seminueva y usada en el Perú | ⏳ |
| 2 | 2 · hero — subtítulo | venta y alquiler de equipos seminuevos para minería, construcción y agricultura. 24 años de experiencia respaldándote. | Venta y alquiler de maquinaria para minería, construcción y agricultura en Lima y todo el país, además de repuestos y attachments. 24 años de experiencia respaldándote. | ⏳ |
| 3 | 2 · hero — "24 años" dinámico | estático | calculado con JS desde año de fundación | 🛑 en espera — NO implementar (decisión 2026-12-28) |
| 4 | 3 · nosotros — marcas | Caterpillar, Volvo, Komatsu, Case, John Deere, JCB, etc. | cliente confirma/corrige la lista real (ver bloque MARCAS) | ❓ |
| 5 | 3 · nosotros — intro | bullets actuales (Maquinaria de vanguardia / Trayectoria / Repuestos y componentes) | MultiMAQ Perú: venta y alquiler de maquinaria nueva, seminueva y usada para minería, construcción y agricultura, además de repuestos y attachments. | ⏳ |
| 6 | 4 · catálogo — H2 | Maquinaria & Equipos | Catálogo de Maquinaria Nueva, Usada y Seminueva | ⏳ |
| 7 | 4 · catálogo — intro | Ofrecemos una amplia gama de maquinaria pesada y equipos para construcción y minería. | Venta y alquiler de maquinaria para construcción y minería en Lima y todo el Perú. Stock disponible, envíos a nivel nacional. | ⏳ |
| 8 | 4 · catálogo — lista de equipos | 15 ítems (ver bloque abajo) | cliente confirma cuáles vende y condición (nueva/seminueva/usada) | ❓ |
| 9 | 4 · sección "Attachments" | comentada en el HTML | reactivarla como referencia breve, o dejar comentada hasta tener página /attachments | ⏳ |
| 10 | 4 · sección "Alquiler" | comentada en el HTML | reactivarla — "alquiler de maquinaria pesada Lima" es keyword valiosa | ⏳ |
| 11 | 5 · contacto — otras redes | (ninguna) | Facebook/Instagram/TikTok: link visible + actualizar `sameAs` (técnico) | ❓ |

### Bloque MARCAS — confirmar con cliente

```
¿Vende/reacaba unidades usadas de todas?
- Caterpillar
- Volvo
- Komatsu
- Case
- John Deere
- JCB
- Otras marcas a agregar/quitar: ____________

MODELOS FRECUENTES (para futuras fichas por equipo):
- ____________
```

### Bloque EQUIPOS (15) — confirmar condición

```
1.  Excavadora sobre orugas
2.  Excavadora sobre neumáticos
3.  Rodillos
4.  Tractor sobre orugas
5.  Motoniveladora
6.  Cargador frontal
7.  Telehandler
8.  Minicargador
9.  Retroexcavadora
10. Camión articulado
11. Camión fuera de carretera
12. Grupo electrógeno diésel
13. Plataforma
14. Compresora
15. Torre de iluminación
```

### Keyword strategy (contexto)

Posicionamiento **confirmado**: "Venta y alquiler de maquinaria nueva,
seminueva y usada". Preferencia: **"maquinaria"**, no "equipos".
También: **repuestos** y **attachments** (futuras páginas propias).

```
maquinaria pesada
maquinaria nueva
maquinaria seminueva
maquinaria usada
maquinaria nueva Perú
maquinaria usada Perú
maquinaria seminueva Lima
venta de maquinaria pesada Perú
alquiler de maquinaria pesada
alquiler de maquinaria Lima
repuestos para maquinaria pesada
repuestos Lima          (o "respuestos" — ambas ortografías se buscan)
respuestos para maquinaria
attachments para maquinaria pesada
cucharones / rippers / martillos hidráulicos / pulgares hidráulicos
-- secundario (genérico, evitarlo en copy) --
equipos de construcción
equipos usados para minería
```

---

## Tabla 2 — Cambios invisibles/técnicos (registro, sin revisión del cliente)

No se ven al abrir el sitio: JSON-LD, meta tags, manifest, service worker, etc.

| # | Área | Cambio | Estado |
|---|---|---|---|
| T1 | head — title | `Maquinaria Nueva, Usada y Seminueva en Perú \| MultiMAQ Perú` (59 chars) + `og:title`/`twitter:title` sincronizados | ✅ 2026-12-28 |
| T2 | head — meta description | `Venta y alquiler de maquinaria nueva, seminueva y usada en Lima y todo el Perú. Repuestos y attachments.` (111 chars) + `og:description`/`twitter:description` sincronizados | ✅ 2026-12-28 |
| T3 | JSON-LD — description | Wording confirmado: maquinaria nueva/seminueva/usada + repuestos + attachments | ✅ 2026-12-28 |
| T4 | JSON-LD — geo | Coordenadas reales de Google Maps, 6 decimales (-12.084235, -77.008378) | ✅ 2026-12-28 |
| T5 | JSON-LD — openingHours | `Mo-Fr 08:00-17:00` (8 AM–5 PM, confirmado por cliente) | ✅ 2026-12-28 |
| T6 | JSON-LD — sameAs | LinkedIn (perfil personal) | ✅ 2026-12-28 |
| T7 | JSON-LD — estructura | LocalBusiness: name, url, telephone, email, image, address, areaServed | ✅ 2026-12-28 |
| T8 | head — social/SEO base | Canonical, Open Graph, Twitter Cards, `og:image` → `maquinarias.jpg` | ✅ 2026-12-28 |
| T9 | site.webmanifest | `description` (wording confirmado) + `lang: es-PE` | ✅ 2026-12-28 |
| T10 | robots.txt | Sitemap corregido: `multiply.corlaez.com` → `multimaqperu.com/sitemap.xml` | ✅ 2026-12-28 |
| T11 | sitemap.xml | `lastmod` 2026-12-28 | ✅ 2026-12-28 |
| T12 | sw.js | HTML network-first + `SITE_CACHE_VERSION` v3 (fix cache obsoleto) | ✅ 2026-12-28 |
| T13 | footer — año copyright | Dinámico con JS, fallback estático 2027 (implementación técnica; texto ya visible aprobado) | ✅ 2026-12-28 |
| T14 | JSON-LD — sameAs | ¿Existe página de **empresa** de LinkedIn? Si sí, reemplazar perfil personal (`/company/…` es lo semánticamente correcto) | ❓ requiere dato |
| T15 | og:image | Imagen dedicada 1200×630 (hoy `maquinarias.jpg` 600×400) | pendiente |

## Pendientes futuros (no en esta ronda)

- Páginas por categoría (`/excavadoras-usadas`, etc.) — mayor salto de SEO; aplazado.
- Páginas dedicadas `/repuestos` y `/attachments` — línea confirmada, no crear todavía.
- Google Business Profile (map pack "maquinaria pesada Lima").
- Mejora de `alt` text del catálogo (pendiente de Tabla 1 filas 4 y 8).
