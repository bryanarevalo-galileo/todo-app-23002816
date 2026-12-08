# To-do List 23002816

Aplicación móvil para gestionar tareas pendientes, hecha con Ionic 8, Angular 20 y Capacitor. Las tareas se guardan en el dispositivo (`localStorage`), así que no necesita servidor.

## Funcionalidades

| Pantalla | Ruta | Qué hace |
|---|---|---|
| Inicio | `#/inicio` | Muestra el número de tareas pendientes y completadas. |
| Agregar | `#/agregar` | Crea una tarea con nombre, descripción y tipo (trabajo, casa o negocios). |
| Tareas | `#/tareas` | Lista las tareas, permite marcarlas como completadas y eliminarlas. |
| Detalle | `#/tareas/:id` | Muestra nombre, descripción, tipo y estado de una tarea. |

## Generar la aplicación Android

Requisitos:

- Node.js 20 o superior y [pnpm](https://pnpm.io)
- JDK 21
- Android SDK (se instala con [Android Studio](https://developer.android.com/studio)), con la variable `ANDROID_HOME` apuntando a él

```bash
git clone https://github.com/bryanarevalo-galileo/todo-app-23002816.git
cd todo-app-23002816
pnpm install --frozen-lockfile
pnpm build:app
```

`pnpm build:app` compila la app web, agrega la plataforma Android si no existe (`capacitor.config.ts` define el identificador `io.ionic.todoapp`), sincroniza y genera el APK con Gradle. El resultado queda en:

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Para instalarlo, copia el APK a un teléfono Android y ábrelo (hay que permitir la instalación de orígenes desconocidos), o arrástralo a un emulador de Android Studio.

## Estructura

```text
src/app/
├── models/task.ts            Modelo y tipos permitidos
├── services/task.service.ts  Estado de las tareas y persistencia
├── tabs/                     Barra de navegación inferior
└── pages/                    Inicio, agregar, lista y detalle
```

## Decisiones

- Enrutamiento por hash (`#/...`): evita reglas de reescritura de rutas al servir la app empaquetada.
- Estado con signals de Angular: las pantallas se actualizan solas al agregar, completar o eliminar.
- Sin `ionicons`: las pestañas usan solo texto para no añadir dependencias fuera del lockfile.
