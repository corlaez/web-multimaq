# indexCEO.md — Pendientes de aprobación del cliente (CEO) · index.html

> Documento de trabajo, no se despliega. **Cada fila = una decisión pendiente.**
> Buscar el marcador en `deploy/index.html` (lista en `ceo-markers.txt`).
>
> **Estados:** ⏳ pendiente aprobación · 🛑 en espera · ❓ requiere dato del cliente

## Tabla de decisiones

| # | CEO-EDIT | Sugerencia | Actual | Propuesto | Estado |
|---|---|---|---|---|---|
| 1 | 0 · head | Title con wording confirmado ("nueva") | Maquinaria Pesada Usada y Seminueva en Perú \| MultiMAQ Perú | Maquinaria Nueva, Usada y Seminueva en Perú \| MultiMAQ Perú | ✅ aplicado 2026-12-28 |
| 2 | 0 · head | Meta description | Venta y alquiler de maquinaria pesada y equipos de construcción en Perú. | Venta y alquiler de maquinaria nueva, seminueva y usada en Lima y todo el Perú. Repuestos y attachments. | ✅ aplicado 2026-12-28 |
| 3 | 2 · hero | H1 | Maquinaria pesada de clase mundial | Maquinaria nueva, seminueva y usada en el Perú | ⏳ |
| 4 | 2 · hero | Subtítulo | venta y alquiler de equipos seminuevos para minería, construcción y agricultura. 24 años de experiencia respaldándote. | Venta y alquiler de maquinaria para minería, construcción y agricultura en Lima y todo el país, además de repuestos y attachments. 24 años de experiencia respaldándote. | ⏳ |
| 5 | 2 · hero | "24 años" dinámico con JS | estático | calculado desde año de fundación | 🛑 en espera — no implementar |
| 6 | 3 · nosotros | Confirmar lista de marcas | Caterpillar, Volvo, Komatsu, Case, John Deere, JCB, etc. | (cliente confirma/corrige — ver bloque MARCAS) | ❓ |
| 7 | 3 · nosotros | Párrafo introductorio | bullets actuales | MultiMAQ Perú: venta y alquiler de maquinaria nueva, seminueva y usada para minería, construcción y agricultura, además de repuestos y attachments. | ⏳ |
| 8 | 4 · catálogo | H2 del catálogo | Maquinaria & Equipos | Catálogo de Maquinaria Nueva, Usada y Seminueva | ⏳ |
| 9 | 4 · catálogo | Intro del catálogo | Ofrecemos una amplia gama de maquinaria pesada y equipos para construcción y minería. | Venta y alquiler de maquinaria para construcción y minería en Lima y todo el Perú. Stock disponible, envíos a nivel nacional. | ⏳ |
| 10 | 4 · catálogo | Confirmar lista de equipos (15) + condición | ver bloque abajo | cliente confirma cuáles vende y condición (nueva/seminueva/usada) | ❓ |
| 11 | 4 · catálogo | Sección "Attachments" (comentada) | comentada | reactivarla como referencia breve, o dejar comentada | ⏳ |
| 12 | 4 · catálogo | Sección "Alquiler" (comentada) | comentada | reactivarla | ⏳ — "alquiler de maquinaria pesada Lima" es keyword valiosa |
| 13 | 5 · contacto | sameAs: perfil personal vs empresa | LinkedIn personal | linkedin.com/company/… si existe página de empresa | ❓ |
| 14 | 5 · contacto | Horario de atención | (sin dato) | `openingHours` en JSON-LD: Mo-Fr 08:00-17:00 | ✅ aplicado 2026-12-28 |
| 15 | 5 · contacto | Otras redes (Facebook/Instagram/TikTok) | (sin dato) | link visible + `sameAs` | ❓ |

---

## Bloques para copiar/pegar

### Keyword strategy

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

### MARCAS — confirmar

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

### Equipos (15) — confirmar condición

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

### Marcadores en el HTML (ver `ceo-markers.txt`)

```
CEO-EDIT:0   head: title + meta description
CEO-EDIT:1   JSON-LD (negocio)
CEO-EDIT:2   hero: H1 + subtítulo
CEO-EDIT:3   nosotros
CEO-EDIT:4   catálogo
CEO-EDIT:5   contacto
CEO-EDIT:6   footer
```

---

## Pendientes futuros (no en esta ronda)

- Páginas por categoría (`/excavadoras-usadas`, etc.) — mayor salto de SEO; aplazado.
- Páginas dedicadas `/repuestos` y `/attachments` — línea confirmada, no crear todavía.
- `og:image` dedicada 1200×630 (hoy `maquinarias.jpg` 600×400).
- Google Business Profile (map pack "maquinaria pesada Lima").
- Mejora de `alt` text del catálogo (pendiente de filas 6 y 10).
