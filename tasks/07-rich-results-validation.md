# 07 — Validación de rich results / datos estructurados

**Money cost:** $0
**Time estimate:** 15–30 min (ahora) + re-check post-indexación (10 min)
**Effort:** S
**Depende de:** — (la herramienta funciona sin GSC); mejora con tarea 01 hecha
**Aprobación de cliente:** no requerida

## Contexto

El JSON-LD LocalBusiness ya está deployed y validado localmente (JSON.parse ✔).
Falta confirmarlo contra las herramientas oficiales de Google y fijar una rutina
de no-regresión para futuros cambios (indexCEO.md Tabla 1 aún puede editar cosas).

Estado actual del JSON-LD (verificado en live 2026-12-29):
- `@type: LocalBusiness`, name, description (nueva, seminueva y usada…), url,
  telephone, email, image, address (Av. Del Aire 529, La Victoria, Lima),
  geo (-12.084235, -77.008378), areaServed (Perú), openingHours (Mo-Fr 08:00-17:00),
  sameAs (1: LinkedIn personal de Óscar).

## Steps

1. **Rich Results Test** (https://search.google.com/test/rich-results):
   - Pegar `https://multimaqperu.com/` → "URL inspection".
   - Confirmar: detecta `LocalBusiness`, **0 errors**. Warnings aceptables
     (campos opcionales como priceRange no son errores).
2. **Schema.org Validator** (https://validator.schema.org/):
   - Pegar la URL o el bloque JSON-LD → revisar warnings de modelado
     (ej. propiedades recomendadas faltantes).
3. **Post-indexación (tras tarea 01, ~1–2 semanas)**:
   - GSC → URL Inspection de la home → ver "Enriquecimiento" / cobertura.
   - Nota: LocalBusiness NO tiene reporte dedicado de "mejoras" en GSC (eso es
     para FAQ/Product/Recipe). El monitoreo local se hace a mano: buscar
     "MultiMAQ Perú" y "maquinaria usada Lima" y ver si aparece el panel/
     rich snippet — se revisa mensualmente, no esperes resultado en días.
4. **Rutina de no-regresión** (cada vez que se edite el JSON-LD, ej. al aprobarse
   filas de indexCEO.md Tabla 1):
   - `node -e` con JSON.parse del bloque (ya se hace en el flujo actual) ✔
   - Re-correr Rich Results Test después del deploy.
   - Regla: cambios en JSON-LD = cambio invisible → se aplican directo, PERO se
     documentan en seo-rank.md / commit message.

## Decisions

- **priceRange**: agregar `"priceRange": "$$"` o similar? → opcional, valor SEO
  marginal, y maquinaria pesada es ticket alto ("$$$"?). **Skip** salvo que el
  cliente quiera señalizar rango de precios. (No es error si falta.)
- **foundingDate**: NO agregar. "24 años" está en pausa (decisión 2026-12-28,
  requiere año de fundación confirmado ~2002). Si el cliente lo confirma después,
  agregar `foundingDate` + decisión sobre año dinámico en copy.
- **sameAs**: hoy 1 entry (LinkedIn personal). Si se decide LinkedIn company
  page (tarea 06), agregarla aquí — cambio invisible, directo.
- **@type**: LocalBusiness está bien. Candidados más específicos que Google
  soporta: no existe "machineryDealer" en schema.org core; LocalBusiness es el
  contenedor correcto. No cambiar.
- **¿FAQPage?** → no por ahora: no hay sección FAQ visible en el sitio (y crearla
  sería cambio visible → cliente). Si algún día hay FAQ, su marcado solo muestra
  rich results si el contenido es visible y real.

## Acceptance criteria

- [x] Rich Results Test: LocalBusiness detectado, 0 errors (ejecutado por el
      owner 2026-12-29; captura/advertencias exactas pendientes de anotar)
- [x] validator.schema.org: 0 errors (warnings opcionales ok — owner 2026-12-29)
- [ ] Rutina de re-validación escrita en el flujo de trabajo (este doc basta)
- [ ] Post-indexación: confirmar en GSC que la URL está indexada sin problemas de
      structured data

## Riesgos

- Ninguno en sí (validación es read-only). El riesgo es dejar el JSON-LD roto en
  un futuro edit → por eso la rutina del step 4.
- Si Google muestra warnings persistentes por "image" (maquinarias.jpg 600×400):
  la tarea 03 (og:image 1200×630) puede resolverlo si se apunta el `image` del
  JSON-LD a la nueva card también (decisión entonces: og:image y JSON-LD image
  pueden compartir archivo o no).
