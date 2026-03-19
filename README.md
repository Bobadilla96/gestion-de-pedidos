# Gestion de Pedidos (Angular)

Aplicacion frontend para simular la operacion interna de una empresa que gestiona pedidos, desde su creacion hasta su entrega.

## Estado actual

- UI migrada a Tailwind CSS (sin Angular Material).
- Layout profesional con sidebar colapsable y header.
- Iconos SVG propios en navegacion, dashboard y acciones de tabla.
- Favicon personalizado en `src/favicon.ico`.
- Flujo principal implementado: login, dashboard, listado, alta, edicion, detalle y cambios de estado.
- Manejo global de errores con interceptor + notificaciones tipo toast.

## Stack tecnico

- Angular 17 (standalone components + lazy loading)
- NgRx (Store, Effects, Selectors, DevTools)
- Tailwind CSS + SCSS
- RxJS
- Jest + jest-preset-angular (tests unitarios)

## Funcionalidades implementadas

- Autenticacion mock con roles `admin` y `vendedor`.
- Guards de rutas por autenticacion y rol.
- Fake backend interceptor para `GET/POST/PUT/DELETE /api/orders`.
- Delay simulado en red y error 500 aleatorio para pruebas.
- Tabla de pedidos con:
- filtro por estado, texto y fechas
- ordenamiento por columnas (con flechas asc/desc)
- paginacion client-side
- acciones ver, editar y eliminar
- Formulario de pedidos con `FormArray` de items y total en tiempo real.
- Vista de detalle con timeline de estados y transiciones validas.
- Dashboard con KPIs y resumen de ultimos pedidos.

## Credenciales demo

- Admin: `admin@demo.com` / `admin123`
- Vendedor: `vendedor@demo.com` / `vendedor123`

## Estructura principal

- `src/app/core`: auth, interceptors, models, services
- `src/app/api`: fake backend separado (interceptor, rutas mock y repositorio en memoria)
- `src/app/mocks`: datos mock de usuarios, clientes y pedidos
- `src/app/store`: estado global de pedidos (actions/reducer/effects/selectors)
- `src/app/features`: modulos de negocio (auth, dashboard, orders, admin)
- `src/app/shared`: layout, componentes compartidos e iconos UI

## Scripts

- `npm start`: servidor de desarrollo
- `npm run build`: build de produccion
- `npm run build:demo`: build con base-href para GitHub Pages
- `npm test`: tests en modo watch
- `npm run test:headless`: tests headless
- `npm run test:ci`: tests para CI + coverage

## Ejecucion local

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar la app:

```bash
npm start
```

3. Abrir en navegador:

- `http://localhost:4200/`

## Demo en GitHub Pages

- URL esperada: `https://bobadilla96.github.io/gestion-de-pedidos/`
- Workflow de deploy: `.github/workflows/gestion-pedidos-demo-pages.yml`

Pasos para habilitar la demo:

1. Ir al repo en GitHub: `Settings -> Pages`.
2. En `Build and deployment`, seleccionar `Source: GitHub Actions`.
3. Hacer push a `main` (o ejecutar el workflow manualmente desde `Actions`).
4. Esperar que termine `Deploy Gestion de Pedidos Demo (GitHub Pages)`.

## Testing y CI

- Suite actual: 21 tests unitarios.
- CI configurado en:
- `.github/workflows/gestion-pedidos-component-tests.yml`

Para ejecutar cobertura local:

```bash
npm run test:ci
```

## Notas de comportamiento

- El fake backend trabaja en memoria. Al recargar la pagina, los datos vuelven al estado mock inicial.
- El interceptor puede devolver error 500 aleatorio (aprox. 1 de cada 20 requests) para validar manejo de errores.
