# Fases

| Fase | Contenido | Estado |
|---|---|---|
| 0 | Proyecto Expo, tokens, fuentes, componentes base | Hecha |
| 1 | Login con Clerk (código por correo y Google), cliente de API, React Query | Hecha |
| 2 | Conectar WhatsApp, guards de sesión, pestañas nativas | Hecha |
| 3 | Inicio, cuentas, movimientos (lista, búsqueda, filtros, borrar) | Hecha |
| 4 | Registro de gasto, ingreso y transferencia con teclado de centavos | Hecha |
| 5 | Presupuesto: quincena y pagos fijos con «Ya pagué» | Hecha |
| 6 | Perfil: plan, WhatsApp, cerrar sesión | Hecha |
| 7 | Onboarding, editar movimientos, metas, deudas, límites, reporte semanal | Hecha |
| 8 | Pruebas de lógica (`npm test`) y perfiles de EAS (`eas.json`) | Hecha |
| 9 | Primer build en EAS, prueba en dispositivos y publicación en tiendas | Pendiente: necesita la cuenta de Expo y las de Apple y Google |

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
