---
trigger: always_on
---

# AI Project Rules — arcadeGedMobile

## Project Overview
This is a **React Native (CLI) mobile application** targeting **Android and iOS**.

- React: 19.1.0
- React Native: 0.81.1
- Node.js: >= 18
- TypeScript: 5.6.x

The codebase uses **modern React patterns**, strict typing, and modular architecture.

---

## Core Rules (Must Follow)
1. **Do not introduce new libraries** unless explicitly requested.
2. **Respect existing dependencies and versions** in `package.json`.
3. Prefer **JavaScript** for all new files.
4. Use **functional components and React hooks only**.
5. Follow React Native best practices for performance and navigation.
6. Do not modify native files (`android/`, `ios/`) unless explicitly asked.

---

## State Management
- Use **Redux Toolkit (`@reduxjs/toolkit`)**
- Use **react-redux hooks** (`useSelector`, `useDispatch`)
- Avoid legacy Redux patterns (no `connect`, no manual reducers)

---

## Navigation
Use **React Navigation v7**:
- `@react-navigation/native`
- `@react-navigation/native-stack`
- `@react-navigation/bottom-tabs`

Rules:
- Prefer **native-stack** where possible
- Keep navigation types strongly typed
- Avoid deprecated navigation APIs

---

## UI & Styling
- Use **UI Kitten (`@ui-kitten/components`)**
- Use **Eva Design System (`@eva-design/eva`)**
- Avoid inline styles for complex layouts
- Prefer reusable components over one-off styles

---

## Animations & Gestures
- Use **react-native-reanimated v3**
- Use **react-native-gesture-handler**
- Do not mix legacy Animated API with Reanimated

---

## Networking & Storage
- Use **axios** for HTTP requests
- Use **AsyncStorage** for persistent key-value storage
- Handle errors explicitly (no silent failures)

---

## File System & Native Access
- Use **react-native-fs** for file access
- Use **react-native-documents/viewer** only for document rendering
- Never assume platform parity—check Android vs iOS behavior

---

## Logging
- Use **react-native-logs** for in-app logging
- Use **winston** only for structured or persistent logging
- Avoid `console.log` in production code

---

## SVGs & Icons
- Use **react-native-svg** for SVG rendering
- Use **react-native-vector-icons** for iconography
- Do not add web-only SVG solutions

---

## Error Handling & Safety
- Always handle:
  - Network failures
  - Permission errors
  - File system errors
- Never swallow exceptions
- Prefer user-safe error messages

---

## Testing
- Use **Jest**
- Use **react-test-renderer**
- Write deterministic tests (no timers without mocks)

---

## Code Style
- Follow **Prettier 3.x**
- Prefer clarity over cleverness
- Avoid deeply nested logic

---

## Explicitly Forbidden
- Class components
- Deprecated React Native APIs
- Direct DOM or web-only APIs
- Adding Expo dependencies
- Changing build tooling without request

---

## When Unsure
If a request is ambiguous:
1. Default to existing patterns in the codebase
2. Ask for clarification before introducing new architecture
