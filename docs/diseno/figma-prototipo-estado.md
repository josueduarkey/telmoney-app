# Prototipo TelMoney en Figma: estado

Archivo: Telmoney - Brand Guideline, página **Mobile App** (los IDs de cada nodo están en `figma-ledger.json`).

## Límites del plan Starter que cambiaron el plan original
- **Máximo 3 páginas por archivo.** Las 6 "páginas" del prompt son ahora **6 secciones** dentro de la página Mobile App: 00 Cover, 01 Design System & Variables, 02 Components, 03 Mobile App Flows (390×844), 04 Dark Mode & Noche Financiera y 05 Prototype Connections.
- **1 modo por colección de variables.** Claro y oscuro son dos colecciones con los mismos nombres: `Grano/Light` y `Grano/Dark`. Con un plan de pago se pueden unir en una sola colección con modos.
- **Límite mensual de llamadas MCP.** Se agotó mientras construía las pantallas.

## Hecho
- **Variables:** `Grano/Primitives` (41 colores), `Grano/Light` y `Grano/Dark` (28 roles cada una) y `Grano/Spacing` (escala de espaciado y radios). Todas tienen scopes y code syntax web.
- **Estilos:** 12 estilos de texto (Display/XL a Numpad, con Plus Jakarta Sans e Inter), Shadow/Card, Shadow/Float, Shadow/Dark, Blur/Bar, Grain y Shadow/Float + Blur.
- **Sección 01:** documentación de color (pares Light/Dark), tipografía, espaciado, radios, efectos y degradados.
- **Sección 02:** 42 iconos y 21 sets de componentes, cada uno con variante Theme=Light/Dark: Button, Chip, Pill/Origen, Pill/Estado, Tab bar, Hero/Número del día, Fila de gasto, Tecla numpad, Sheet/Quick-add, Chat/Burbuja, Chat/Tarjeta gasto registrado, Simulador/Tarjeta, Insignia/Banco, Gráficos, Noche/Puntaje, Campo, Toggle, Selector de segmento, Encabezado, Feedback (estado vacío y toast) y Sistema iOS.

## Pendiente
1. **Sección 03, pantallas en modo claro.** Home, Quick-add (overlays), Recibo/Voz, Chat, Simulador, Quincena, Historial, Cuenta/Bancos/Ajustes y Onboarding. El script de Home ya estaba listo pero el límite lo bloqueó. Hay que verificar si quedó algo a medias en la sección 03.
2. **Sección 04.** Clonar las pantallas clave, cambiar cada instancia a Theme=Dark y remapear las variables de Light a Dark (id Dark = id Light + 29). Además, la Noche financiera, que es siempre oscura.
3. **Sección 05.** Mapa del flujo y conexiones de prototipo (Smart Animate, overlays y Push).
4. **Sección 00.** Portada e índice, y ajustar el tamaño de las secciones (la 02 se desborda).

## Diferencias con el prompt (gana el Figma de la marca)
- Verde Noche: la marca usa **#06140F**; el prompt pedía #04231A. Usé #06140F.
- Los nombres "Arena" (#F7F5F0) y "Papel" (#FFFDF8) del manual corresponden a `paper` y `card-warm` del prompt. Los valores son los mismos.
- El degradado del plan Pro del manual (#F5C46A, #F4A988, #7DCEB0, #0E9F6E) se documentó aparte de los cielos del prompt.
- Los valores oscuros marcados con (*) son propuestas, porque la marca no define un modo oscuro.

## Datos de ejemplo que cuadran
Hoy es el día 5 de la quincena (viernes 5) y faltan 11 días hasta el 15, así que $80 en tenis bajan el número de $21.70 a $14.43 por día.
- Quincena de $325.50. Gastos de los días 1 a 4: $86.80 (L $19.40, M $24.60, M $21.10, J $21.70).
- Hoy: almuerzo $3.50 y bus $1.20 = $4.70. Te quedan $17.00. Total de la quincena: $91.50.
- Categorías: Comida fuera $34.20, Súper $24.50, Transporte $14.80, Servicios $10.00, Ocio $8.00.
- Ayer: Súper $12.30, Pupusas $4.40 y Recarga $5.00 (suman $21.70).
- Número de mañana: $23.40. Puntaje de la Noche financiera: 78/100.


## Continuación en Claude Design (12-dic-2026)

La Starter de Figma se quedó sin cuota MCP, así que el prototipo se terminó en Claude Design (privado):
https://claude.ai/artifact/1do5YEPENYMUhVnJAumBvV

- 10 pantallas en modo claro con navegación clicable (Play): Onboarding, Hoy + Quick-add, Recibo/Voz, Chat, Simulador, Noche financiera, Quincena, Historial, Cuenta.
- Modo oscuro: Hoy, Chat y Quincena (Theme en Tweaks). La Noche financiera es siempre oscura.
- Portada con la paleta Grano y el índice del flujo.
- Figma no se tocó: las secciones 03–05 y 00 siguen pendientes hasta que se reinicie la cuota.

## v2 en Claude Design (12 dic 2026)

Mismo lienzo: https://claude.ai/artifact/1do5YEPENYMUhVnJAumBvV (privado). Rehecho según `prompt-claude-design-v2.md`:
páginas 00 Cover, 01 Design System, 02 Components, 03 Mobile App Flows (18 pantallas), 04 Modules y 05 Prototype Flow.
Íconos de telmoney-web (más mic, cámara, ojo, flechas y alerta de Lucide); logos de bancos de `src/assets/bancos` (sin bet365).
Pendiente: vinculación con WhatsApp, saldos reales, fórmula del puntaje, logos de suscripciones (Brandfetch).
