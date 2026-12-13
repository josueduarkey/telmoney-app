# Arquitectura

App de Expo (SDK 58) con Expo Router. Lee y escribe en la API del bot (`/me` y `/v1/me/*`) con la sesión de Clerk.

## Carpetas

```
src/
  app/            solo rutas
    _layout.tsx   providers y guard de sesión (Stack.Protected)
    (auth)/       login: código por correo y Google
    (app)/        guard de WhatsApp conectado
      conectar    vincular WhatsApp con «vincular 123456»
      (tabs)/     NativeTabs; cada pestaña tiene su Stack con título grande
      registro, movimiento/[id]   hojas para crear y editar movimientos
      abono, nueva-meta, nueva-deuda, nuevo-limite   hojas con el teclado de monto
      bienvenida  onboarding: cuentas e ingreso
  core/           infraestructura sin pantallas
    api/          cliente tipado (openapi-fetch), errores, tipos generados
    auth/         puente del token de Clerk hacia el cliente
    config/       variables de entorno
    navigation/   opciones de header compartidas
    providers/    Clerk + React Query
    query/        QueryClient y llaves
  design/         tokens, fuentes y componentes base
  features/       un módulo por dominio: api.ts, hooks.ts, components/, index.ts
  lib/            utilidades puras (dinero, fechas)
```

## Reglas

- `app/` no tiene lógica: compone hooks y componentes de `features/`.
- Una feature solo importa de `core/`, `design/`, `lib/` y del `index.ts` de otra feature.
- Los datos del servidor viven en React Query. Cada escritura invalida las llaves que cambia.
- Cada escritura pasa por `useKeyedMutation` (`core/query/mutation.ts`): genera la `Idempotency-Key` una vez por acción del usuario, la reusa en los reintentos e invalida las llaves que cambia (`moneyKeys` cuando cambia dinero).
- Los tipos de `/v1` salen de `docs/api/openapi.json` con `npm run api:types`. `/me` no está en el contrato y se tipa a mano en `features/session/types.ts`.
- Componentes nativos cuando existen: NativeTabs, headers y buscador del Stack nativo, formSheet, `Alert`, SF Symbols y Material Symbols, y `@expo/ui` (SwiftUI y Jetpack Compose) para el segmentado y el interruptor.

## Pruebas

`npm test` corre Jest (jest-expo) sobre la lógica pura: dinero, fechas, teclado, agrupación, quincena, límites, reporte y onboarding. Las pruebas viven en `__tests__/` junto a su módulo.

## Sesión

1. Sin sesión de Clerk: `(auth)`.
2. Con sesión, `GET /me` decide: `vinculado: false` abre `conectar`; si no, las pestañas.
3. Un 401 cierra la sesión. Al cerrar sesión se limpia la caché.

## Variables

Ver `.env.example`. `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` es la misma instancia de Clerk que usa la web.
