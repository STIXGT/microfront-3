# app-03 (Microfrontend)

Este proyecto es un **microfrontend remoto** (remote) construido con **React + TypeScript** y empaquetado con **Rspack**, usando **Module Federation**.

## Qué expone

Nombre del remote: `app_03`

Exposes:

- `app_03/ProductList` → `./src/components/ProductList.tsx`
- `app_03/useProductList` → `./src/hooks/useProductList.ts`

Shared (singletons): `react`, `react-dom`.

## Desarrollo

> Nota: este paquete usa `react: "workspace:*"` y `react-dom: "workspace:*"`, así que normalmente se instala/ejecuta desde el **root del monorepo** con `pnpm`.

- Instalar dependencias:
  - `pnpm install`
- Levantar el remote en modo dev:
  - `pnpm start`

Servidor de desarrollo:

- URL base: `http://localhost:8083/`
- `remoteEntry`: `http://localhost:8083/remoteEntry.js`

## Build

- Build producción:
  - `pnpm build`
- Build dev (output en modo development):
  - `pnpm build:dev`
- Servir el build generado (desde `dist/`):
  - `pnpm build:start`

## Cómo consumirlo desde un host (idea rápida)

En el host, registra el remote apuntando a:

- `app_03@http://localhost:8083/remoteEntry.js`

Luego importa lo expuesto, por ejemplo:

- `import("app_03/ProductList")`
