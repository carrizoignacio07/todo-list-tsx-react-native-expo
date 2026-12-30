# Todo List — React Native and Expo

A mobile to-do list application built with **React Native**, **Expo**, and **TypeScript**. It lets users create, complete, and delete tasks through a simple interface.

## Features

- Add tasks using a text input.
- Mark tasks as completed or pending.
- Delete tasks.
- View a progress counter showing completed tasks.
- Display an empty state when there are no tasks.
- Mobile-first interface using native components and touch-friendly styles.

## Technologies

- [Expo](https://expo.dev/) ~58
- [React Native](https://reactnative.dev/) 0.88
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- React Native Safe Area Context
- React Native Reanimated
- React Native Gesture Handler
- ESLint with the Expo configuration

## Project structure

```text
.
├── assets/
├── src/
│   ├── app/
│   │   ├── _layout.tsx
│   │   └── ToDoList.tsx
│   ├── components/
│   │   └── TaskView.tsx
│   └── types/
│       └── index.ts
├── app.json
├── package.json
└── tsconfig.json
```

## Requirements

- Node.js
- npm or a compatible package manager
- Expo Go on a mobile device, or a configured Android/iOS emulator

## Installation and development

```bash
git clone https://github.com/carrizoignacio07/todo-list-tsx-react-native-expo.git
cd todo-list-tsx-react-native-expo
npm install
npx expo start
```

Open the app with [Expo Go](https://expo.dev/go), an Android emulator, an iOS simulator, or a development build.

## Available scripts

```bash
npm run start
npm run android
npm run ios
npm run web
npm run lint
```

## Data model

Tasks use the following TypeScript types:

```ts
export type STATUS = "pending" | "completed";

export type Task = {
  id?: number;
  task: string;
  status: STATUS;
};
```

## Current status

Tasks are stored in memory during the current session. The list resets when the app is reloaded or closed; persistent local storage or backend synchronization could be added in the future.

## License

This project is licensed under the [MIT License](./LICENSE).