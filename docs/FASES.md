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
| 7 | Onboarding, editar movimientos, metas, deudas, límites, reporte semanal | Pendiente |
| 8 | Pruebas (lógica de `lib/` y `features/`), builds con EAS, publicación | Pendiente |

## Para probar

1. Copia `.env.example` a `.env` y pon la publishable key de Clerk.
2. En Clerk, activa el código por correo y Google, y agrega `email` al token de sesión.
3. `npx expo start` y abre en Expo Go o en un development build.
