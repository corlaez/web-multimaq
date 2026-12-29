# 05 — Google Business Profile (GBP)

**Money cost:** $0
**Time estimate:** 1–2 h activas + **espera de verificación 1–4 semanas** (el paso más lento de todo el plan → arrancarlo pronto)
**Effort:** M
**Depende de:** teléfono/correo accesibles para verificación; dirección real (Av. Del Aire 529) documentable
**Aprobación de cliente:** datos de negocio ya confirmados (dirección, horario, phone). Solo la categoría/tipo de negocio pueden querer opinar → decisiones abajo.

## Contexto

**Por qué esta es la tarea más importante para "salir como negocio":** el JSON-LD
LocalBusiness le hace *entender* a Google que el sitio es un negocio local, pero
el **mapa / local pack / panel de conocimiento** requieren un GBP verificado.
Sin GBP, el sitio puede rankear orgánico pero no sale en el mapa ni en el panel.

NAP a mantener idéntico en todas partes (Name, Address, Phone):
- Nombre: **"MULTIMAQ PERU"** (decidido — preferencia cliente + deriva de RUC;
  no hay letrero físico y el logo dice solo "MULTIMAQ" — ver Decisions).
  Web/JSON-LD ACTUALIZADOS a "MULTIMAQ PERU" (orden del owner 2026-12-29) →
  NAP idéntico web ↔ GBP.
- Razón social (SUNAT/RUC — solo para verificación y contextos legales/formales,
  NO para el nombre del perfil): **MULTIMAQ PERU SAC**
- Dirección: **Av. Del Aire 529, La Victoria, Lima 15034** (código postal ya
  declarado en el JSON-LD como `postalCode`; usar el mismo en GBP)
- Teléfono: **+51 943 510 954**
- Web: **https://multimaqperu.com**
- Horario: **Mo-Fr 08:00-17:00** (ya está en el JSON-LD como `openingHours`)

## Steps

1. **Crear**: https://business.google.com → "Agregar calificación a tu negocio"
   (o gestionar si ya existe uno_claimed por alguien anterior — verificar primero
   buscando "MultiMAQ" en Maps).
2. **Nombre exacto**: "MultiMAQ Perú" — NUNCA keyword-stuffing tipo "MultiMAQ Perú
   | Maquinaria Usada Lima" (viola guidelines → riesgo de suspensión del perfil).
3. **Categoría principal** (ver Decisions) + categorías secundarias sugeridas.
4. **Tipo de ubicación**: storefront vs negocio de zona de servicio (ver Decisions).
   Dirección: Av. Del Aire 529, La Victoria, Lima 15034 (pin en el mapa debe caer bien).
5. **Contacto**: phone +51 943 510 954, website multimaqperu.com, email
   ventas@multimaqperu.com.
6. **Horario**: Lunes–Viernes 08:00–17:00. (¿Sábado? — decisión pendiente con el
   cliente; el JSON-LD actual solo tiene Mo-Fr. Si aparece sábado, actualizar GBP
   Y JSON-LD juntos para no desincronizar.)
7. **Verificación** — el método que Google ofrezca:
   - Email/teléfono (instantáneo si está disponible) → mejor caso.
   - Video verification: grabar ~45s mostrando el local, maquinaria y dirección —
     OJO: sin letrero físico (ver Riesgos) el video puede no bastar; el postcard
     es el fallback seguro.
   - Postcard: PIN por correo físico → 5–14 días de espera.
   - **NO usar** la dirección del cliente sin su OK si es casa particular; usar
     la dirección del negocio tal como aparece en registros/facturas.
8. **Post-verificación (completar al 100%)**:
   - Descripción: misma propuesta del sitio ("Venta y alquiler de maquinaria
     nueva, seminueva y usada en Lima y todo el Perú. Repuestos y attachments.")
   - **Fotos**: 10+ (fachada/local, maquinaria propia — usar las de `equipos/`,
     equipo trabajando, logo). Las fotos son de los factores más influyentes del
     local pack junto con reseñas y categoría.
   - Servicios/Productos: lista (venta excavadoras, venta cargadoras, alquiler,
     repuestos, attachments) con los términos del sitio.
   - Atributos: "Da servicio en el sitio", "Envío", medios de pago, etc.
   - Enlaces: web + LinkedIn (mismo sameAs del JSON-LD).
9. **Rutina**: responder preguntas ("Questions") semanalmente; revisar Insights
   (búsquedas/direcciones/llamadas) mensualmente.

## Decisions

- **¿Con qué cuenta de Google se crea? (decidido 2026-12-29)** → La cuenta del
  cliente (o un Gmail dedicado del negocio) como **Owner**; el owner del proyecto
  entra como **Manager**. El GBP NO debe quedar atado al Gmail personal de nadie:
  quien es Owner tiene las llaves del listing (puede borrarlo, recuperarlo de una
  suspensión, transferirlo). Paths aceptables en orden:
  1. Cliente lo crea (o lo creamos con su Gmail de negocio) → cliente Owner, nosotros Manager.
  2. Gmail dedicado del negocio (ej. multimaqperu.negocio@gmail.com) como Owner,
     credenciales en el password manager del negocio.
  3. Parche temporal: crear con Gmail propio → agregar al cliente como Owner →
     removerse después. Nunca dejarlo así como estado final.
- **Categoría principal**: buscar en el autocomplete de GBP. Candidatas reales a
  evaluar (la de mayor ingreso primero):
  - "Construction equipment supplier" / proveedor de equipos de construcción
  - "Equipment rental service" / servicio de alquiler de equipos
  - "Machinery parts supplier" / proveedor de partes de maquinaria (para repuestos)
  - Secundarias: las que apliquen de la lista (alquiler + repuestos + venta).
  → Si venta > alquiler en ingresos, categoría principal = la de venta/supplier.
  → Preguntar al cliente si tiene duda (afecta a qué búsquedas aparece).
- **Storefront vs Service-area business (SAB)**:
  - ¿Clientes pueden ir a Av. Del Aire 529 a ver/recoger maquinaria? → **Storefront**
    (señales locales más fuertes, aparece en mapa con pin).
  - ¿Solo atendes en obra / entrega? → **SAB** (esconde dirección, define área
    Lima + provinces a servir). Menos confianza señalada.
  → Con local propio en La Victoria, storefront casi seguro es lo correcto.
- **Nombre del perfil** (actualizado 2026-12-29, facts del owner): NO hay letrero
  físico por ahora y el logo más reciente dice solo **"MULTIMAQ"** (sin "Peru",
  sin tilde). Decisión recomendada: **"MULTIMAQ PERU"** (preferencia del cliente):
  - Deriva de la razón social (MULTIMAQ PERU SAC sin sufijo) → en ausencia de
    letrero, es el nombre "real-world" defendible (facturas, RUC, documentos).
  - Incluye "PERU" → desambigua de los MultiMAQ de Argentina (colisión menor ya
    documentada abajo). "MULTIMAQ" solo NO recomendado: más colisión, más
    genérico, no matchea web ni RUC.
  - El logo "MULTIMAQ" no contradice: los logos omiten sufijos geográficos con
    frecuencia; la marca del logo ≠ nombre completo del negocio en el perfil.
  - Mayúsculas: all-caps "MULTIMAQ PERU" válido si es la voz de marca (el logo
    va en caps); "MultiMAQ Peru" en capitalización estándar también y se ve menos
    "capslock" en Maps. Google normaliza case/acentos; lo que SÍ suspende es
    keyword-stuffing ("... | MAQUINARIA USADA LIMA"), no las mayúsculas.
  - Web ACTUALIZADO a "MULTIMAQ PERU" por orden directa del owner (2026-12-29):
    title, og/twitter:title, og:site_name, JSON-LD name, alts (logo ×2, equipo),
    nosotros v1 comentado, from_name del formulario, footer, manifest y comment
    de script.js. El país en prosa sigue "Perú" (ortografía correcta); solo la
    MARCA va sin tilde/all-caps. NAP ahora idéntico web ↔ GBP.
  - **Cambiar el nombre después es FÁCIL**: dashboard → Info → editar nombre →
    review en horas–días. No es permanente como un dominio. Evitar churn
    (cambios frecuentes) y violaciones de guidelines que atraigan escrutinio.
- **Horario sábado**: confirmar con cliente; si hay, reflejar en GBP y JSON-LD a la vez.
- **Video vs postcard**: elegir video si está disponible (días vs semanas).

## Acceptance criteria

- [ ] Perfil verificado y público (aparece en Google Maps buscando "MultiMAQ Perú")
- [ ] Categoría + secundarias correctas, horario Mo-Fr 08:00-17:00
- [ ] NAP idéntico al sitio/JSON-LD (nombre, dirección, phone)
- [ ] 10+ fotos subidas, descripción y servicios completos
- [ ] Website y LinkedIn enlazados
- [ ] A las 2–6 semanas: empezar a aparecer en búsquedas locales de "maquinaria
  [tipo] lima" y recibir llamadas desde GBP (Insights)

## Riesgos / notas

- **Suspensión por nombre keyword-stuffed** → mantener nombre legal exacto.
- Si aparece un GBP viejo/no reclamado del negocio (de otro proveedor o cliente
  anterior), reclamarlo ("Reclamar este negocio") en vez de crear duplicado —
  los duplicados confunden a Google y se pierden.
- **Hallazgo 2026-12-29 (verificado en Maps por el owner)**: hay 2 "MultiMAQ" en
  Argentina y NINGUNO en Perú → no hay perfil que reclamar: **crear nuevo desde
  cero**. Los argentinos no afectan el local pack de Lima (es geo-estrictivo), pero
  sí la consolidación de entidad global/panel de conocimiento → el nombre del
  perfil debe incluir "PERU" (en la forma que se elija) para desambiguar.
- **Confirmado 2026-12-29 (owner)**: los MultiMAQ de Argentina son **NO relacionados**
  (independientes, misma idea de negocio, no se conocen) → ignorarlos por completo:
  no hay link de marca, no sameAs, no obligación de consistencia. Colisión de nombre
  menor; el sufijo "Perú" desambigua. Opcional futuro (fuera del alcance SEO):
  registro de marca MultiMAQ en INDECI si al cliente le importa proteger el nombre.
- **SIN letrero físico (hallazgo 2026-12-29)** → la verificación de storefront por
  video asume ver branding en el local; sin letrero, el video puede rechazarse.
  Alternativas:
  1. **Postcard PIN** a Av. Del Aire 529 (funciona sin letrero; 5–14 días; alguien
     debe estar en la dirección para leer el código).
  2. Si NO hay atención walk-in en esa dirección → considerar **service-area
     business** (esconde dirección, define Lima como área; verificación más
     simple, sin requisito de letrero) — local pack más débil que storefront.
     DECIDIR CON CLIENTE: ¿reciben clientes en el local o solo atención en obra/entrega?
  3. Opcional (gasto cliente ~S/ 50–150): lona/letrero básico con logo +
     "MULTIMAQ PERU" → verificación por video trivial + confianza local futura.
     Decisión del cliente, no bloquea la tarea.
- GBP + reseñas (tarea 06) son el combo; GBP solo sin reseñas rinde ~mitad.
- Timeline realista: verificación días-semanas → primeras impresiones locales
  2–6 semanas → panel de conocimiento meses (consolidación de entidad, tarea 06).
