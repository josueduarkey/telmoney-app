# Fases

| Fase | Contenido | Estado |
|---|---|---|
| 0 | Proyecto Expo, tokens, fuentes, componentes base | Hecha |
| 1 | Login con Clerk (código por correo y Google), cliente de API, React Query | Hecha |
| 2 | Conectar WhatsApp o usar la app sin WhatsApp, guards de sesión, pestañas nativas | Hecha; usar la app sin WhatsApp espera que se despliegue el PR #11 del bot |
| 3 | Inicio, cuentas, movimientos (lista, búsqueda, filtros, borrar) | Hecha |
| 4 | Registro de gasto, ingreso y transferencia con teclado de centavos | Hecha |
| 5 | Presupuesto: quincena y pagos fijos con «Ya pagué» | Hecha |
| 6 | Perfil: plan y uso, editar nombre, avisos de cobros, ocultar cuentas, «¿Me alcanza?», Noche financiera, WhatsApp, cerrar sesión | Hecha; crear, editar y borrar categorías espera que se despliegue el PR #8 del bot |
| 7 | Onboarding, editar movimientos, metas y deudas (crear, editar, borrar, abonar), límites, reporte semanal | Hecha; enviar el reporte por WhatsApp espera que se despliegue el PR #9 del bot |
| 8 | Pruebas de lógica (`npm test`) y perfiles de EAS (`eas.json`) | Hecha |
| 9 | Primer build en EAS, prueba en dispositivos y publicación en tiendas | Pendiente: necesita la cuenta de Expo y las de Apple y Google |

## Lo que falta del bot

| Para qué | Qué hace falta en la API | Fase |
|---|---|---|
| Crear, editar y borrar categorías | Fusionar y desplegar el PR #8 del bot. La app ya lo usa | 6 |
| Enviar el reporte por WhatsApp | Aplicar la migración 0042 y desplegar el PR #9 del bot. La app ya lo usa; el correo queda para después | 7 |
| Borrar la cuenta desde la app | Aplicar la migración 0043, desplegar el PR #10 del bot y activar en Clerk que cada quien pueda borrar su cuenta. Apple lo exige (regla 5.1.1(v)). La app ya lo usa | 9 |
| Usar la app sin WhatsApp | Aplicar la migración 0044 en Neon y desplegar el PR #11 del bot, que va después de #8, #9 y #10. La app ya lo usa: sin él, «Usar sin WhatsApp» da error | 2 |

«Ver planes» solo informa. Para vender Plus o Pro dentro de la app en iOS, Apple pide compras integradas (regla 3.1.1), así que no hay botón de pago.

## Para probar

1. Copia `.env.example` a `.env` y pon la publishable key de Clerk.
2. En Clerk, activa el código por correo y Google, y agrega `email` al token de sesión.
3. `npx expo start` y abre en Expo Go o en un development build.

## Builds

```
npx eas-cli@latest init
npx eas-cli@latest env:create --name EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY --environment production
npx eas-cli@latest build --profile preview
```

`development` es un development client, `preview` sale como APK e instalación interna, y `production` sube el número de build solo.
