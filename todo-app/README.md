# To-do List 23002816

Aplicación web móvil para gestionar tareas pendientes, hecha con Ionic 8 y Angular 20. Las tareas se guardan en el `localStorage` del navegador, así que no necesita servidor.

## Funcionalidades

| Pantalla | Ruta | Qué hace |
|---|---|---|
| Inicio | `#/inicio` | Muestra el número de tareas pendientes y completadas. |
| Agregar | `#/agregar` | Crea una tarea con nombre, descripción y tipo (trabajo, casa o negocios). |
| Tareas | `#/tareas` | Lista las tareas, permite marcarlas como completadas y eliminarlas. |
| Detalle | `#/tareas/:id` | Muestra nombre, descripción, tipo y estado de una tarea. |

## Requisitos

- Node.js 20 o superior
- [pnpm](https://pnpm.io)

## Uso

```bash
pnpm install --frozen-lockfile
pnpm start
```

Abre `http://localhost:4200`. Para verla como móvil, activa el modo dispositivo en las herramientas de desarrollo del navegador (`Cmd+Opt+I`, luego `Cmd+Shift+M`).

Para generar la versión estática en `www/`:

```bash
pnpm build
```

`www/` se puede servir con cualquier servidor estático, por ejemplo `python3 -m http.server -d www`.

## Estructura

```text
src/app/
├── models/task.ts            Modelo y tipos permitidos
├── services/task.service.ts  Estado de las tareas y persistencia
├── tabs/                     Barra de navegación inferior
└── pages/                    Inicio, agregar, lista y detalle
```

## Decisiones

- Enrutamiento por hash (`#/...`): permite abrir la app desde cualquier hosting estático sin reglas de reescritura.
- Estado con signals de Angular: las pantallas se actualizan solas al agregar, completar o eliminar.
- Sin `ionicons`: las pestañas usan solo texto para no añadir dependencias fuera del lockfile.
