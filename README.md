# Todo List - React Native + Expo

Aplicación móvil de lista de tareas desarrollada con **React Native**, **Expo** y **TypeScript**. Permite crear, completar y eliminar tareas desde una interfaz simple y clara.

## Funcionalidades

- **Agregar tareas** desde un campo de texto.
- **Marcar tareas como completadas** o volver a dejarlas pendientes.
- **Eliminar tareas** de la lista.
- **Contador de progreso** con el total de tareas completadas.
- **Estado vacío** cuando todavía no hay tareas cargadas.
- **Interfaz móvil** con componentes nativos y estilos adaptados a pantallas táctiles.

## Tecnologías utilizadas

- [Expo](https://expo.dev/) ~58
- [React Native](https://reactnative.dev/) 0.88
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Expo Router](https://docs.expo.dev/router/introduction/) para el enrutamiento basado en archivos
- [React Native Safe Area Context](https://github.com/th3rdwave/react-native-safe-area-context)
- [React Native Reanimated](https://docs.swmansion.com/react-native-reanimated/)
- [React Native Gesture Handler](https://docs.swmansion.com/react-native-gesture-handler/)
- [ESLint](https://eslint.org/) con configuración de Expo

## Estructura del proyecto

```text
.
├── assets/                  # Íconos, splash y recursos gráficos
├── src/
│   ├── app/                 # Rutas/pantallas (Expo Router)
│   │   ├── _layout.tsx      # Layout principal con Stack
│   │   └── ToDoList.tsx     # Pantalla principal de la lista de tareas
│   ├── components/          # Componentes reutilizables
│   │   └── TaskView.tsx     # Tarjeta individual de tarea
│   └── types/               # Tipos TypeScript
│       └── index.ts         # Tipos Task y STATUS
├── app.json                 # Configuración de Expo
├── package.json             # Dependencias y scripts
└── tsconfig.json            # Configuración de TypeScript
```

## Requisitos previos

- [Node.js](https://nodejs.org/) instalado
- [npm](https://www.npmjs.com/) o un gestor compatible
- [Expo Go](https://expo.dev/go) en tu dispositivo móvil, o un emulador/simulador configurado

## Instalación y ejecución

1. Clona el repositorio:

   ```bash
   git clone https://github.com/carrizoignacio07/todo-list-tsx-react-native-expo.git
   cd todo-list-tsx-react-native-expo
   ```

2. Instala las dependencias:

   ```bash
   npm install
   ```

3. Inicia el servidor de desarrollo:

   ```bash
   npx expo start
   ```

4. Abre la app en:

   - [Expo Go](https://expo.dev/go)
   - [Emulador de Android](https://docs.expo.dev/workflow/android-studio-emulator/)
   - [Simulador de iOS](https://docs.expo.dev/workflow/ios-simulator/)
   - [Development build](https://docs.expo.dev/develop/development-builds/introduction/)

## Scripts disponibles

```bash
npm run start      # Inicia Expo
npm run android    # Inicia Expo con Android
npm run ios        # Inicia Expo con iOS
npm run web        # Inicia Expo en web
npm run lint       # Ejecuta ESLint
```

## Modelo de datos

Las tareas se manejan con el siguiente tipo:

```ts
export type STATUS = "pending" | "completed";

export type Task = {
  id?: number;
  task: string;
  status: STATUS;
};
```

## Estado actual

La aplicación gestiona las tareas en memoria durante la sesión actual. Al recargar o cerrar la app, la lista se reinicia. Esto la hace una base simple para extender con persistencia local, sincronización o backend.

## Licencia

Este proyecto está bajo la licencia [MIT](./LICENSE).
