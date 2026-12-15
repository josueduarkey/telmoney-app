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
      meta/[id], deuda/[id]       hojas de detalle, y `editar` dentro de cada una
      editar-perfil, avisos-cobros, planes   hojas que abre Perfil
      nueva-categoria, categoria/[id]   crear, renombrar y borrar categorías
      borrar-cuenta   código por correo, borra los datos en el servidor y después el acceso en Clerk
      simulador, noche-financiera   módulos de Inicio; se encienden en Perfil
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
- Los tipos de `/v1` salen de `docs/api/openapi.json` con `npm run api:types`. `/me`, `/me/perfil`, `/me/puntaje` y `/me/disponible` no están en el contrato y se tipan a mano en el `types.ts` de su feature.
- Componentes nativos cuando existen: NativeTabs, headers y buscador del Stack nativo, formSheet, `Alert`, SF Symbols y Material Symbols, y `@expo/ui` (SwiftUI y Jetpack Compose) para el segmentado y el interruptor.
- Lo que solo vale en un teléfono (módulos encendidos, cuentas ocultas) se guarda en SecureStore por usuario; el servidor no lo conoce.

## Pruebas

`npm test` corre Jest (jest-expo) sobre la lógica pura: dinero, fechas, teclado, agrupación, quincena, límites, reporte, onboarding, avisos, planes, puntaje, simulador y cambios de metas y deudas. Las pruebas viven en `__tests__/` junto a su módulo.

## Sesión

1. Sin sesión de Clerk: `(auth)`.
2. Con sesión, `GET /me` decide: `vinculado: false` abre `conectar`; si no, las pestañas.
3. Un 401 cierra la sesión. Al cerrar sesión se limpia la caché.

## Variables

Ver `.env.example`. `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` es la misma instancia de Clerk que usa la web.
