# Aira Academy Dashboard — Project Rules

## Tech Stack

| Layer | Tool |
|---|---|
| Framework | React 18 (`react-jsx` transform — no `import React` in components) |
| Build tool | Vite 6 |
| Language | TypeScript 5 (strict mode) |
| Styling | Tailwind CSS v3 with custom design tokens |
| State | `useReducer` + React Context (`AppContext`) |
| Utilities | `clsx` for conditional class merging |

---

## Folder Structure

```
src/
  types/         — All shared TypeScript interfaces (index.ts)
  data/          — Static data generation (students, parents, faculty, etc.)
  utils/         — Pure functions (no side effects, no React hooks)
  contexts/      — React context + reducer (AppContext)
  hooks/         — Custom hooks (useAccessRequest, useChatbot)
  components/
    layout/      — Sidebar, Topbar, PrivacyBanner
    pages/       — One file per page, named <PageName>Page.tsx
    overlays/    — Full-screen or slide-in overlays
    chat/        — Chatbot UI
    notifications/ — Notification panel
    shared/      — Reusable UI primitives (Card, Toggle, DataTable)
```

**Rule:** Keep components small and single-purpose. Pages orchestrate; primitives render.

---

## TypeScript Rules

- **Strict mode** is on: `strict`, `noUnusedLocals`, `noUnusedParameters`, `noFallthroughCasesInSwitch`.
- Do **not** add `import React from 'react'`. The `react-jsx` transform handles it automatically.
- Use `import type` for type-only imports.
- All component props must be explicitly typed as an `interface`.
- Never use `any`. Use `unknown` if the type is genuinely unknown and narrow it.
- Discriminated unions are preferred for action types (see `AppAction` in `AppContext.tsx`).

---

## State Management

Global app state lives in `src/contexts/AppContext.tsx`.

- State shape: `AppState` interface (login, page, privacy, notifications, chat, overlays, etc.)
- Mutations: Only through `AppAction` dispatch — never mutate state directly.
- Consumers: Import `useApp()` hook — do **not** use `useContext(AppContext)` directly.
- `useApp()` returns `{ state, dispatch, ...actionHelpers }`. Prefer the action helpers over raw dispatch.

**Adding a new global state field:**
1. Add property to `AppState`.
2. Add corresponding `AppAction` variant(s).
3. Handle in `reducer`.
4. Expose a helper from `AppProvider` (e.g., `setFoo: (v) => dispatch({ type: 'SET_FOO', payload: v })`).

---

## Routing / Pages

There is no router library. Page routing is managed by `state.currentPage` (`PageId` union in `types/index.ts`).

`App.tsx` renders the active page component based on `state.currentPage`.

**To add a new page:**
1. Add the page ID string to the `PageId` union in `src/types/index.ts`.
2. Create `src/components/pages/<Name>Page.tsx`.
3. Add a nav entry to `NAV_ITEMS` in `src/components/layout/Sidebar.tsx`.
4. Add a `case` to the page-switch in `src/App.tsx`.

---

## Tailwind Usage

Custom design tokens (defined in `tailwind.config.ts`):

| Token | Value | Use for |
|---|---|---|
| `brand` | `#6c63ff` | Primary accent, active states |
| `brand-light` | `#a29bfe` | Lighter accent, gradients |
| `bg-base` | `#0e1117` | Root background |
| `surface` | `#161b22` | Card / panel background |
| `surface-deep` | `#0d1117` | Table headers, nested surfaces |
| `surface-hover` | `#21262d` | Hover state for surface elements |
| `border-subtle` | `#30363d` | All borders |
| `text-dim` | `#8b949e` | Labels, placeholders, secondary text |
| `text-body` | `#c9d1d9` | Primary body text |
| `text-heading` | `#f0f6fc` | Page titles, strong headings |
| `success` | `#3fb950` | Good attendance, passing grades |
| `warning` | `#d29922` | Near-threshold values |
| `error` | `#f85149` | Critical / failing values |

**Rules:**
- Use these tokens exclusively — no hardcoded hex in `className`.
- Only use inline `style={{ color: ... }}` for values that are computed at runtime (e.g., subject color from `SUBJECT_COLORS`).
- Use `clsx()` for any conditional or composed class strings.
- Use `animate-fadeIn` for page transitions, `animate-slideUp` for slide-up reveals.

---

## Data Layer

All static data lives in `src/data/`. Data files export typed arrays and constants — they do not import from components or contexts.

| File | Exports |
|---|---|
| `students.ts` | `students`, `CLASS_NAMES`, `duplicatePairs` |
| `parents.ts` | `parentAccounts`, `NAMED_PARENTS` — **side-effect on import**: mutates student names |
| `faculty.ts` | `faculty` |
| `classes.ts` | `classes` |
| `timetable.ts` | `timetableData`, `SUBJECT_COLORS` |
| `remarks.ts` | `subjectRemarksPool`, `subjectTeachers`, `getRemarkTier()` |

**Critical:** `src/data/parents.ts` must be imported **before** React renders (it is in `main.tsx` as the first import) because it mutates the `students` array to give named parents realistic child names.

---

## Components

- No class components — only function components.
- No default exports from component files (use named exports).
- Use the `Card` / `CardHeader` primitives from `shared/Card.tsx` for all panel-style containers.
- Use `DataTable<T>` from `shared/DataTable.tsx` for any generic list of typed objects.
- Use `Toggle` from `shared/Toggle.tsx` for all boolean settings controls.
- Slide-in overlays use `translate-x-full → translate-x-0` or `translate-y-full → translate-y-0` transitions. Always render them in the DOM and drive open/close with a CSS class — never with conditional mounting — to preserve the animation.

---

## Hooks

- `useAccessRequest` — Manages the `BroadcastChannel`-based cross-tab access-request flow. Always wrap channel state in `useRef` to avoid stale closures in channel message handlers.
- `useChatbot` — Manages chatbot conversation state and multi-step student lookup logic.

Custom hooks must not import from component files. They may import from `data/`, `utils/`, `types/`, and `contexts/`.

---

## Comments

Write comments only when the **why** is non-obvious: hidden constraints, workarounds, invariants. Do not write comments that restate what the code does. Do not write multi-line docblocks.

---

## Scripts

```bash
npm run dev       # Start Vite dev server (HMR)
npm run build     # Type-check + production build to dist/
npm run preview   # Serve the production build locally
npx tsc --noEmit  # Type-check only (no output)
```

Before any merge, `npm run build` must succeed with zero TypeScript errors.
