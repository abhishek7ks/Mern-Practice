# Frontend Engineering Mastery Roadmap (2026–2027)

**Prepared:** 24 November 2026  
**Purpose:** A future learning track to follow *after* completing the existing JavaScript Mastery Q1–Q520 plan.  
**Scope:** React, TypeScript for frontend, modern application state/data, Next.js App Router, UI engineering, accessibility, performance, testing, deployment and production frontend architecture.

> This roadmap does not replace the JavaScript Q1–Q520 plan. JavaScript mastery remains the current priority. HTML, CSS and Tailwind are treated as already studied foundations: this roadmap includes a short readiness audit and advanced practical refreshers, not another beginner HTML/CSS course.

## How to use this roadmap

- The question count is **420**, but 420 is not a magic number. Remove duplicated work and add questions when a genuine gap appears.
- Every question is an actionable task. Phase descriptions state the skills each group is intended to prove.
- Difficulty: 🟢 Easy · 🟡 Medium · 🔴 Hard · 🟣 Advanced / production.
- Track each item as `✅ Already knew`, `🧠 Learned and solved`, `🔁 Revisit`, or `🚀 Used in a project`.
- If you need a solution, close it and recreate the implementation from a blank file before marking the task complete.
- A phase is complete only when you can explain the concept, implement it without a tutorial, debug a variation and pass the phase checkpoint.
- Build projects independently. Do not measure mastery only by the number of checked boxes.

## Research and stack policy

Research snapshot: **24 November 2026**. Use stable releases for production learning. Do not pin a patch version in this permanent roadmap; verify current compatibility when starting the track.

| Area | Default learning choice | Notes |
| --- | --- | --- |
| UI library | React 19.3 | Learn React itself before moving into a framework. |
| Full-stack React framework | Next.js 16.x App Router | Use the currently supported stable 16.x release; avoid canary for production projects. |
| SPA/build tooling | Vite 8.x | Use it for standalone React apps and component-level learning, not as an additional framework to master deeply. |
| Type system | Current stable TypeScript supported by the toolchain | TypeScript 7.0 is available, but verify compatibility across Next.js, editor, lint, test and build tooling before adopting it. |
| Styling | CSS fundamentals + Tailwind CSS 4.x | The roadmap assumes Tailwind basics; focus on architecture, tokens, variants and maintainability. |
| Server-state/data fetching | TanStack Query 5.x where client-side server-state caching is needed | Do not add it automatically to every Next.js Server Component data flow. |
| Client/global state | React state and Context first; Zustand when shared client state becomes complex | Avoid introducing global state for local component state. |
| Routing | Next.js App Router as the main framework router; React Router concepts as an SPA alternative | Learn one primary routing model deeply. |
| Forms/validation | Native browser forms + React form patterns; React Hook Form and Zod for complex forms | Server validation remains authoritative; client validation improves UX. |
| Unit/component tests | Vitest + React Testing Library | Test user-observable behavior, not implementation details. |
| E2E tests | Playwright | Cover critical user journeys in a real browser. |
| Component documentation | Storybook stable channel | Storybook 11 was in beta in the research window; use the current stable channel, not beta. |
| UI primitives | Accessible native HTML first; Radix/shadcn-style components when useful | Understand the underlying semantics; do not treat a component kit as a substitute for accessibility. |

### Important technical decisions

1. **React before Next.js.** Next.js documentation assumes familiarity with React. First learn component composition, state, rendering, effects, forms and data flow in a standalone React application; then learn App Router and server/client boundaries.
2. **TypeScript after JavaScript.** The user plans to finish JavaScript Q1–Q520 first. TypeScript appears in this later frontend track, not in the current JS phase.
3. **Do not overuse `useEffect`, `useMemo` or `useCallback`.** Learn state derivation and React's data flow first. React Compiler can automatically optimize many cases; measure before manually memoizing.
4. **Separate the kinds of state.** Component state, URL state, server state and cross-component client state are different problems. Use the simplest tool that fits.
5. **Next.js App Router is the main Next track.** Learn Server Components, Client Components, streaming, caching, Server Functions/Actions, Route Handlers and deployment behavior. Learn Pages Router mainly to recognize and maintain existing code.
6. **Accessibility and performance are core engineering tasks**, not final polish. Use WCAG 2.2 as a baseline and measure Core Web Vitals.
7. **AI coding tools are helpers, not a substitute for fundamentals.** Include code review, generated-code verification, debugging and security checks in your workflow.

---

# Phase 0 — Frontend foundation audit (Q1–Q10)

**Expected skill:** Confirm that HTML/CSS/Tailwind and browser fundamentals are sufficiently strong to build React interfaces. If an item is weak, revise that specific topic only; do not restart all basics.

- [ ] Q1 🟢 [Semantic HTML] Rebuild a content page using landmarks, headings, lists, buttons and links without unnecessary `div` elements.
- [ ] Q2 🟢 [Forms] Create a form with correct labels, input types, required fields and browser-native validation.
- [ ] Q3 🟡 [Accessibility] Navigate a page using only the keyboard and fix missing focus states and incorrect interactive elements.
- [ ] Q4 🟢 [CSS layout] Recreate a responsive two-column layout using Grid or Flexbox without fixed-width hacks.
- [ ] Q5 🟡 [Responsive design] Build a layout that adapts to mobile, tablet and desktop using content-driven breakpoints.
- [ ] Q6 🟡 [CSS architecture] Refactor repeated styles into design tokens, reusable classes or Tailwind theme values.
- [ ] Q7 🟡 [Browser] Explain DOM, CSSOM, rendering, layout, paint and compositing at a practical level.
- [ ] Q8 🟡 [Browser] Inspect network requests, console errors, layout shifts and accessibility issues in DevTools.
- [ ] Q9 🟡 [Git/tooling] Create a clean frontend repository with formatting, linting, scripts and a useful README.
- [ ] Q10 🔴 [Foundation checkpoint] Build a responsive multi-page static SaaS marketing site and audit it for semantics, keyboard access, responsive behavior and visual consistency.

# Phase 1 — React core and component thinking (Q11–Q60)

**Expected skill:** Build component-driven interfaces, understand JSX, props, rendering, lists, events, controlled inputs and component composition without relying on a UI framework.

- [ ] Q11 🟢 [React setup] Create a React application with Vite and explain the role of the development server and production build.
- [ ] Q12 🟢 [JSX] Convert a static HTML section into valid JSX and explain JSX expressions.
- [ ] Q13 🟢 [Components] Create and compose function components with clear responsibilities.
- [ ] Q14 🟢 [Exports] Split components into modules using named and default exports appropriately.
- [ ] Q15 🟢 [Props] Pass data into child components and render it safely.
- [ ] Q16 🟢 [Props] Define and validate a component's expected props using TypeScript later; initially reason about the contract in JavaScript.
- [ ] Q17 🟢 [Children] Create reusable layout components that accept `children`.
- [ ] Q18 🟡 [Composition] Build a card, dialog and page-shell API using composition rather than many boolean props.
- [ ] Q19 🟢 [Expressions] Render dynamic text, attributes and computed values in JSX.
- [ ] Q20 🟢 [Conditional UI] Render loading, empty, error and success states using conditional rendering.
- [ ] Q21 🟢 [Lists] Render arrays using `map()` and stable keys.
- [ ] Q22 🟡 [Keys] Demonstrate why array indexes can cause UI state bugs when list items are inserted, removed or reordered.
- [ ] Q23 🟡 [Lists] Build a grouped, nested list with stable identifiers and accessible markup.
- [ ] Q24 🟢 [Events] Handle click, input, submit and keyboard events in React.
- [ ] Q25 🟡 [Event behavior] Explain event propagation and prevent accidental form submission.
- [ ] Q26 🟢 [State] Add component state with `useState` and update it immutably.
- [ ] Q27 🟢 [State] Implement a toggle, tab selector and disclosure widget using state.
- [ ] Q28 🟡 [State] Update objects and arrays in state without mutating the existing value.
- [ ] Q29 🟡 [State] Use functional state updates when the next value depends on the previous value.
- [ ] Q30 🟡 [State] Explain why state updates are scheduled and why reading state immediately after setting it can be misleading.
- [ ] Q31 🟢 [Controlled inputs] Build a controlled text input and display its current value.
- [ ] Q32 🟡 [Forms] Build a multi-field controlled form with validation messages.
- [ ] Q33 🟡 [Forms] Compare controlled and uncontrolled inputs and choose appropriately.
- [ ] Q34 🟡 [Refs] Use `useRef` to access an input and focus it after an action.
- [ ] Q35 🟡 [Refs] Store a mutable non-rendering value in a ref and explain why state is not appropriate.
- [ ] Q36 🟡 [Composition] Build a reusable button with variants, disabled state and loading state.
- [ ] Q37 🟡 [Composition] Build compound components for tabs or an accessible menu.
- [ ] Q38 🟡 [Composition] Replace a component with excessive prop combinations using composition and smaller components.
- [ ] Q39 🟡 [State design] Lift state to the nearest common parent when sibling components must coordinate.
- [ ] Q40 🟡 [State design] Identify and remove duplicated state by deriving values from existing state.
- [ ] Q41 🟢 [Fragments] Use fragments correctly and avoid unnecessary wrapper elements.
- [ ] Q42 🟡 [Portals] Render a modal into a portal and preserve correct event and focus behavior.
- [ ] Q43 🟡 [Error handling] Use an Error Boundary for render-time errors and explain what it does not catch.
- [ ] Q44 🟡 [Strict Mode] Explain React Strict Mode's development checks and fix impure rendering logic.
- [ ] Q45 🟡 [Rendering] Explain the difference between rendering a component and committing DOM updates.
- [ ] Q46 🟡 [Reconciliation] Explain how element type and keys affect preservation or reset of component state.
- [ ] Q47 🟡 [State reset] Reset a form or nested component intentionally using keys or explicit state changes.
- [ ] Q48 🟡 [Custom components] Build a reusable empty-state component with title, description and actions.
- [ ] Q49 🟡 [Component API] Design a component API that supports icons, labels, descriptions and slots without overcomplication.
- [ ] Q50 🟡 [UI states] Build a data panel with loading skeleton, empty, error, retry and populated states.
- [ ] Q51 🔴 [Debugging] Fix a component that re-renders incorrectly because state was mutated directly.
- [ ] Q52 🔴 [Debugging] Fix a list whose child state appears on the wrong row after sorting.
- [ ] Q53 🔴 [Debugging] Diagnose an input that loses focus because a component is declared inside another component.
- [ ] Q54 🔴 [Architecture] Refactor a large page component into cohesive reusable components without fragmenting it excessively.
- [ ] Q55 🔴 [Rendering] Use React DevTools to inspect component hierarchy, props and state.
- [ ] Q56 🔴 [Behavior] Implement an accessible modal with Escape handling, focus restoration and background scroll management.
- [ ] Q57 🔴 [Behavior] Implement an accessible combobox with keyboard navigation and active-option management.
- [ ] Q58 🔴 [Behavior] Build a reusable toast system with timeout cleanup and announcement behavior.
- [ ] Q59 🔴 [Architecture] Define component boundaries for a complex dashboard using a page/layout/feature/component structure.
- [ ] Q60 🟣 [Checkpoint] Build a component-driven analytics dashboard using mock data, responsive layout, filters, tabs, modal and complete UI states.

# Phase 2 — Hooks, rendering model and state architecture (Q61–Q105)

**Expected skill:** Understand hooks, effects, derived state, reducers, context, custom hooks, transitions and the rules of React.

- [ ] Q61 🟢 [Hooks] Explain the Rules of Hooks and identify invalid hook usage.
- [ ] Q62 🟢 [useState] Implement lazy initial state for an expensive initialization.
- [ ] Q63 🟡 [useEffect] Use an effect to synchronize with an external system and explain why derived data usually does not need an effect.
- [ ] Q64 🟡 [useEffect] Identify missing dependencies and fix stale-closure bugs.
- [ ] Q65 🟡 [useEffect] Implement cleanup for subscriptions, timers and event listeners.
- [ ] Q66 🟡 [useEffect] Prevent race conditions when asynchronous requests finish out of order.
- [ ] Q67 🔴 [useEffect] Cancel obsolete requests with `AbortController` and handle unmount or dependency changes correctly.
- [ ] Q68 🟡 [useReducer] Model a multi-step form with a reducer and explicit actions.
- [ ] Q69 🟡 [useReducer] Compare reducer state transitions with several independent `useState` calls.
- [ ] Q70 🟡 [Context] Share theme or locale state using Context without prop drilling.
- [ ] Q71 🔴 [Context] Diagnose unnecessary re-renders caused by a frequently changing context value.
- [ ] Q72 🟡 [Custom hooks] Extract reusable behavior into a custom hook with a clear API.
- [ ] Q73 🟡 [Custom hooks] Build `useDebouncedValue` with correct timer cleanup.
- [ ] Q74 🟡 [Custom hooks] Build `useMediaQuery` without causing server-rendering mismatches.
- [ ] Q75 🟡 [Custom hooks] Build `useEventListener` with correct cleanup and stable behavior.
- [ ] Q76 🟡 [Custom hooks] Build a reusable local-storage hook with serialization and storage errors handled.
- [ ] Q77 🔴 [External stores] Subscribe to an external store with `useSyncExternalStore` and explain snapshot requirements.
- [ ] Q78 🟡 [Transitions] Use `useTransition` to distinguish urgent updates from non-urgent rendering work.
- [ ] Q79 🟡 [Deferred values] Use `useDeferredValue` for an expensive filtered result and compare it with debouncing.
- [ ] Q80 🟡 [Actions] Use React 19 form Actions and `useActionState` for a form with pending and error states.
- [ ] Q81 🟡 [Optimistic UI] Use `useOptimistic` for a user action that should appear immediately before the server confirms it.
- [ ] Q82 🟡 [Optimistic UI] Roll back or reconcile optimistic state after a failed mutation.
- [ ] Q83 🟡 [Refs] Use `useImperativeHandle` sparingly to expose a focused imperative API.
- [ ] Q84 🟡 [IDs] Use `useId` for accessible label/control relationships, not for list keys.
- [ ] Q85 🔴 [Concurrent rendering] Explain why render work may be restarted and why rendering must remain pure.
- [ ] Q86 🟡 [Suspense] Use Suspense with a supported data or lazy-loading boundary and design a meaningful fallback.
- [ ] Q87 🟡 [Lazy loading] Lazy-load a heavy feature with `lazy()` and `Suspense` in a Vite React app.
- [ ] Q88 🔴 [Error boundaries] Design nested error boundaries so one failing feature does not take down the entire app.
- [ ] Q89 🟡 [State machines] Model a multi-step upload or onboarding flow with explicit states and transitions.
- [ ] Q90 🟡 [State architecture] Separate ephemeral UI state, URL state, server state and global client state.
- [ ] Q91 🔴 [State architecture] Refactor duplicated state into a single source of truth and derived selectors.
- [ ] Q92 🔴 [React Compiler] Explain what React Compiler optimizes and how to verify its effect.
- [ ] Q93 🟡 [Memoization] Use `memo`, `useMemo` and `useCallback` only after identifying and measuring a real performance issue.
- [ ] Q94 🔴 [Memoization] Remove unnecessary manual memoization and compare correctness and profiling results with compiler optimization enabled.
- [ ] Q95 🔴 [Rendering] Diagnose an effect loop caused by unstable object or function dependencies.
- [ ] Q96 🔴 [Rendering] Diagnose a stale closure in an interval, subscription or async callback.
- [ ] Q97 🔴 [Rendering] Fix an expensive component tree by improving state locality before applying memoization.
- [ ] Q98 🔴 [Architecture] Decide whether Context, reducer, Zustand or URL state is the best fit for four different scenarios.
- [ ] Q99 🔴 [State management] Build a small feature store with selectors and testable actions.
- [ ] Q100 🔴 [State management] Implement undo/redo for structured editor state using immutable snapshots.
- [ ] Q101 🔴 [State management] Persist only selected state and handle schema/version changes.
- [ ] Q102 🔴 [Debugging] Use React DevTools Profiler to identify commits and avoid guessing about performance.
- [ ] Q103 🔴 [Testing] Test a custom hook's initial, update, error and cleanup behavior.
- [ ] Q104 🔴 [Architecture] Write a short state-ownership document for a multi-page application.
- [ ] Q105 🟣 [Checkpoint] Build an interactive workflow editor prototype with reducers, custom hooks, optimistic actions, undo/redo and tested state transitions.

# Phase 3 — TypeScript for frontend engineering (Q106–Q145)

**Expected skill:** Write maintainable, strict TypeScript in React applications; type component APIs, forms, API data and complex UI state.

- [ ] Q106 🟢 [Types] Convert JavaScript props into explicit TypeScript prop types.
- [ ] Q107 🟢 [Types] Type strings, numbers, booleans, arrays and object literals correctly.
- [ ] Q108 🟢 [Props] Type optional props and provide defaults safely.
- [ ] Q109 🟡 [Props] Type `children`, `ReactNode` and component composition slots.
- [ ] Q110 🟡 [Events] Type input, form, keyboard and mouse event handlers.
- [ ] Q111 🟡 [Events] Type event handlers without using `any` or unsafe casts.
- [ ] Q112 🟡 [State] Type `useState` for nullable values and discriminated unions.
- [ ] Q113 🟡 [Reducers] Type reducer state and action unions exhaustively.
- [ ] Q114 🟡 [Context] Create a strongly typed Context with a safe provider hook.
- [ ] Q115 🟡 [Refs] Type DOM refs and imperative handles.
- [ ] Q116 🟡 [Generics] Create a reusable generic data table component.
- [ ] Q117 🟡 [Generics] Type generic select/autocomplete components while preserving value types.
- [ ] Q118 🟡 [Unions] Model loading, success, empty and error states with discriminated unions.
- [ ] Q119 🟡 [Narrowing] Narrow unknown API data safely using guards and runtime validation.
- [ ] Q120 🟡 [Utility types] Use `Pick`, `Omit`, `Partial`, `Required`, `Record` and `ReturnType` in component contracts.
- [ ] Q121 🔴 [Advanced types] Use generic constraints and indexed access types for reusable form fields.
- [ ] Q122 🔴 [Advanced types] Create a typed event map for a reusable UI event emitter.
- [ ] Q123 🔴 [Advanced types] Use template literal types for safe route or translation keys.
- [ ] Q124 🟡 [API types] Define request, response and error types for an API client.
- [ ] Q125 🔴 [Runtime validation] Validate API responses with Zod and infer TypeScript types from schemas.
- [ ] Q126 🟡 [Forms] Type React Hook Form values from a Zod schema.
- [ ] Q127 🟡 [Generics] Build a reusable `PaginatedResponse<T>` type and consume it in multiple screens.
- [ ] Q128 🟡 [JSX] Understand `JSX.Element`, `ReactNode` and component return types.
- [ ] Q129 🟡 [Type narrowing] Handle optional props and nullable server data without non-null assertions.
- [ ] Q130 🔴 [Type safety] Replace `any` with `unknown`, validation and precise types in a deliberately unsafe component.
- [ ] Q131 🟡 [Configuration] Configure strict TypeScript options for a React project.
- [ ] Q132 🟡 [Modules] Organize type-only imports and avoid runtime imports for types.
- [ ] Q133 🔴 [Third-party types] Type a wrapper around a third-party UI component without losing its accessible native props.
- [ ] Q134 🔴 [Polymorphic components] Design a typed component that can render as different semantic elements without unsafe prop leakage.
- [ ] Q135 🔴 [Server/client contracts] Share safe DTO types without importing server-only modules into the browser bundle.
- [ ] Q136 🔴 [Testing] Type test factories and mocks without masking incorrect production contracts.
- [ ] Q137 🔴 [Type debugging] Resolve a complex generic inference problem by simplifying and testing the type contract.
- [ ] Q138 🔴 [Migration] Migrate a medium-sized React JavaScript application to TypeScript incrementally.
- [ ] Q139 🔴 [Code quality] Enforce strict type checking in CI and prevent new unsafe `any` usage.
- [ ] Q140 🔴 [Type architecture] Design shared frontend types without coupling every feature to one giant global types file.
- [ ] Q141 🟣 [Checkpoint] Build a typed component library containing Button, Dialog, Select, DataTable and FormField with generic APIs.
- [ ] Q142 🟡 [TS current tooling] Compare the currently stable TypeScript compiler with the project toolchain and run type-check/build/test compatibility checks.
- [ ] Q143 🔴 [Types] Type async server-state queries and mutations, including loading and error outcomes.
- [ ] Q144 🔴 [Types] Model permissions and feature flags as typed capability checks.
- [ ] Q145 🟣 [Assessment] Review a frontend codebase for type unsoundness, unsafe casts and duplicated contracts; produce a migration plan.

# Phase 4 — Routing, data fetching, forms and client state (Q146–Q190)

**Expected skill:** Build realistic multi-page SPAs, synchronize URL and UI state, fetch remote data, handle mutations and manage forms reliably.

- [ ] Q146 🟢 [Routing] Set up React Router in a standalone Vite application.
- [ ] Q147 🟢 [Routing] Create nested routes and shared layouts.
- [ ] Q148 🟢 [Routing] Read path parameters and query parameters.
- [ ] Q149 🟡 [Routing] Implement protected route behavior and explain why frontend guards are not server authorization.
- [ ] Q150 🟡 [Routing] Add route-level error and not-found pages.
- [ ] Q151 🟡 [Routing] Use loaders/actions or an appropriate route data API for route-level data.
- [ ] Q152 🟡 [Routing] Preserve filters, sorting and pagination in URL search parameters.
- [ ] Q153 🔴 [Routing] Restore a shareable filtered view from a copied URL.
- [ ] Q154 🟡 [Routing] Implement lazy route modules and route-level code splitting.
- [ ] Q155 🔴 [Routing] Compare React Router's declarative, data and framework modes and identify when each is appropriate.
- [ ] Q156 🟢 [Fetching] Fetch data with the browser Fetch API and handle JSON parsing.
- [ ] Q157 🟡 [Fetching] Display loading, empty, error and success states without flicker.
- [ ] Q158 🟡 [Fetching] Cancel obsolete requests during route changes or search updates.
- [ ] Q159 🔴 [Fetching] Prevent stale responses from overwriting newer search results.
- [ ] Q160 🟡 [Fetching] Implement debounced search with immediate UI feedback.
- [ ] Q161 🟡 [TanStack Query] Configure a QueryClient and understand query keys.
- [ ] Q162 🟡 [TanStack Query] Fetch and cache a paginated resource.
- [ ] Q163 🟡 [TanStack Query] Configure stale time, garbage collection and refetch behavior intentionally.
- [ ] Q164 🟡 [TanStack Query] Invalidate the right query keys after a mutation.
- [ ] Q165 🔴 [TanStack Query] Implement optimistic update with rollback and server reconciliation.
- [ ] Q166 🔴 [TanStack Query] Implement infinite queries and cursor-based pagination.
- [ ] Q167 🔴 [TanStack Query] Prevent duplicate requests and handle dependent queries.
- [ ] Q168 🔴 [TanStack Query] Hydrate or prefetch server state where the chosen architecture supports it.
- [ ] Q169 🟡 [API client] Create a typed fetch wrapper with base URL, headers and error normalization.
- [ ] Q170 🔴 [API client] Handle token refresh or session expiry without sending duplicate mutations.
- [ ] Q171 🟡 [Forms] Build a reusable form with React Hook Form.
- [ ] Q172 🟡 [Forms] Validate a form using a Zod schema and display field-level errors.
- [ ] Q173 🟡 [Forms] Implement dependent fields and conditional validation.
- [ ] Q174 🔴 [Forms] Build a multi-step form with draft persistence and resume support.
- [ ] Q175 🔴 [Forms] Handle server validation errors and map them back to form fields.
- [ ] Q176 🔴 [Forms] Prevent duplicate submissions and communicate pending state accessibly.
- [ ] Q177 🟡 [Uploads] Build a file picker with preview, file-size checks and accessible progress feedback.
- [ ] Q178 🔴 [Uploads] Upload files with progress, cancellation and retry behavior.
- [ ] Q179 🔴 [Uploads] Handle signed direct-to-storage upload flows with the backend contract.
- [ ] Q180 🟡 [Zustand] Create a small Zustand store for genuinely shared client UI state.
- [ ] Q181 🟡 [Zustand] Use selectors and shallow comparison to reduce unnecessary subscriptions.
- [ ] Q182 🔴 [Zustand] Split a larger store into slices and test its actions.
- [ ] Q183 🔴 [State] Decide which state belongs in URL, server cache, local component or Zustand for a realistic feature.
- [ ] Q184 🟡 [Persistence] Persist a user preference while avoiding hydration and stale-state issues.
- [ ] Q185 🔴 [Offline UX] Handle offline/online status and queued UI intentions without promising unsupported background sync.
- [ ] Q186 🔴 [Realtime UI] Consume Server-Sent Events or WebSocket events and reconcile them with cached data.
- [ ] Q187 🔴 [Realtime UI] Recover from disconnects and resubscribe without creating duplicate event handlers.
- [ ] Q188 🔴 [API errors] Design retry behavior that distinguishes safe reads from non-idempotent writes.
- [ ] Q189 🔴 [Architecture] Build a feature-based frontend data layer with typed API modules and query hooks.
- [ ] Q190 🟣 [Checkpoint] Build a data-heavy SPA with URL-synced filters, TanStack Query, forms, uploads, optimistic updates and tested loading/error states.

# Phase 5 — Styling systems, component design and accessibility (Q191–Q225)

**Expected skill:** Build consistent, responsive, accessible interfaces and reusable design systems using CSS/Tailwind without making the codebase brittle.

- [ ] Q191 🟢 [Tailwind v4] Set up Tailwind CSS 4.x using its current recommended integration for the chosen build tool.
- [ ] Q192 🟡 [Design tokens] Define color, spacing, typography, radius, shadow and breakpoint tokens.
- [ ] Q193 🟡 [Themes] Implement light/dark themes using CSS variables and Tailwind theme mapping.
- [ ] Q194 🟡 [Variants] Build reusable component variants without creating conflicting utility classes.
- [ ] Q195 🟡 [Responsive] Create responsive navigation, sidebars, tables and card layouts.
- [ ] Q196 🟡 [Container queries] Use container queries for components that must adapt to their own available width.
- [ ] Q197 🟡 [CSS architecture] Decide when to use Tailwind utilities, CSS modules and global CSS.
- [ ] Q198 🟡 [Design system] Create typography and spacing scales and apply them consistently.
- [ ] Q199 🟡 [Design system] Build accessible Button, Input, Badge, Card and Alert primitives.
- [ ] Q200 🔴 [Component variants] Design component APIs that support sizes, tones, loading, icons and disabled states without boolean-prop explosion.
- [ ] Q201 🟡 [Animation] Use CSS transitions and reduced-motion preferences appropriately.
- [ ] Q202 🟡 [Animation] Build a menu or dialog animation that respects `prefers-reduced-motion`.
- [ ] Q203 🟡 [Motion] Use a motion library only when native CSS and browser transitions are insufficient; explain the trade-off.
- [ ] Q204 🟡 [Accessibility] Audit semantic landmarks, heading structure and accessible names.
- [ ] Q205 🟡 [Accessibility] Ensure every interactive control is keyboard operable with visible focus.
- [ ] Q206 🟡 [Accessibility] Use labels, descriptions, instructions and errors correctly in forms.
- [ ] Q207 🔴 [Accessibility] Implement a dialog with focus trap, Escape behavior, initial focus and focus restoration.
- [ ] Q208 🔴 [Accessibility] Implement an accessible autocomplete/combobox and test keyboard interaction.
- [ ] Q209 🟡 [Accessibility] Use ARIA only when native HTML semantics are insufficient.
- [ ] Q210 🔴 [Accessibility] Test a page with a screen reader and fix missing names, roles, values and announcements.
- [ ] Q211 🟡 [Accessibility] Support zoom, text resizing, high contrast and reduced motion.
- [ ] Q212 🔴 [WCAG] Audit an interface against relevant WCAG 2.2 AA success criteria.
- [ ] Q213 🟡 [Localization] Prepare UI strings, dates, numbers and currency for localization.
- [ ] Q214 🔴 [Localization] Build a layout that handles long translated text and right-to-left direction.
- [ ] Q215 🟡 [Internationalization] Use `Intl` APIs for locale-aware date, number and list formatting.
- [ ] Q216 🔴 [Design systems] Document component usage, states, accessibility and do/don't examples in Storybook stable.
- [ ] Q217 🔴 [Design systems] Add visual regression or interaction checks for key component states.
- [ ] Q218 🔴 [Design systems] Establish a contribution and deprecation process for shared components.
- [ ] Q219 🟡 [Responsive testing] Verify interfaces across viewport sizes and touch input.
- [ ] Q220 🔴 [Visual fidelity] Translate a supplied design into a responsive implementation and document spacing/typography decisions.
- [ ] Q221 🔴 [Complex UI] Build an accessible data table with sorting, filters, column visibility and keyboard support.
- [ ] Q222 🔴 [Complex UI] Build a command palette with search, keyboard navigation and recent actions.
- [ ] Q223 🔴 [Complex UI] Build a drag-and-drop interaction with keyboard-accessible alternatives.
- [ ] Q224 🔴 [Design QA] Find and fix layout shift, overflow, focus loss and inconsistent component states in a real page.
- [ ] Q225 🟣 [Checkpoint] Build a documented mini design system with tokens, themes, accessible primitives and Storybook examples.

# Phase 6 — Next.js App Router foundations (Q226–Q285)

**Expected skill:** Build a modern React application using Next.js App Router, understand server/client execution, routing, rendering, metadata, data access and deployment fundamentals.

- [ ] Q226 🟢 [Next setup] Create a Next.js 16.x application using the stable installation workflow and TypeScript.
- [ ] Q227 🟢 [Project structure] Explain `app`, `public`, configuration, package scripts and route conventions.
- [ ] Q228 🟢 [Routing] Create a route using `page` and `layout` files.
- [ ] Q229 🟢 [Routing] Create nested routes and shared layouts.
- [ ] Q230 🟡 [Routing] Use dynamic route segments for resource detail pages.
- [ ] Q231 🟡 [Routing] Use catch-all and optional catch-all segments appropriately.
- [ ] Q232 🟡 [Routing] Build route groups to organize layouts without changing public URLs.
- [ ] Q233 🟡 [Routing] Implement loading UI using `loading` conventions and Suspense boundaries.
- [ ] Q234 🟡 [Routing] Implement `not-found` and route-level error UI.
- [ ] Q235 🟡 [Navigation] Navigate with `Link`, programmatic navigation and correct history behavior.
- [ ] Q236 🔴 [Navigation] Explain prefetching and test navigation behavior for static and dynamic routes.
- [ ] Q237 🟡 [Server Components] Explain why App Router pages and layouts are Server Components by default.
- [ ] Q238 🟡 [Client Components] Use `'use client'` only at the required client boundary.
- [ ] Q239 🔴 [Boundary design] Move interactive parts into small Client Components while keeping data fetching and static UI on the server where suitable.
- [ ] Q240 🔴 [Serialization] Pass supported serializable values across Server/Client Component boundaries.
- [ ] Q241 🔴 [Boundary debugging] Fix a server-only module accidentally imported into a client bundle.
- [ ] Q242 🔴 [Hydration] Diagnose a hydration mismatch caused by random values, locale formatting or browser-only APIs.
- [ ] Q243 🟡 [Data fetching] Fetch data directly in Server Components and handle failure states.
- [ ] Q244 🟡 [Data fetching] Fetch several independent resources in parallel without unnecessary waterfall latency.
- [ ] Q245 🔴 [Streaming] Stream a slow section with Suspense while rendering the rest of the page.
- [ ] Q246 🟡 [Caching] Explain the current Next.js caching model and distinguish request memoization, data caching, route output and browser caching.
- [ ] Q247 🟡 [Caching] Inspect the behavior of default caching and dynamic data in the current Next.js version rather than relying on older tutorials.
- [ ] Q248 🔴 [Cache Components] Configure and experiment with `cacheComponents` and the `use cache` model supported by the selected Next.js release.
- [ ] Q249 🔴 [Cache Components] Use cache lifetime and tags to define deliberate freshness behavior.
- [ ] Q250 🔴 [Revalidation] Revalidate cached data by path or tag after a mutation.
- [ ] Q251 🔴 [Revalidation] Design cache invalidation for a page with user-specific and public content.
- [ ] Q252 🟡 [Server Functions] Explain Server Functions and the distinction between a Server Function and a Route Handler.
- [ ] Q253 🟡 [Server Actions] Create a form action with server-side validation and user feedback.
- [ ] Q254 🔴 [Server Actions] Validate and authorize every state-changing Server Action as an externally reachable operation.
- [ ] Q255 🔴 [Server Actions] Return typed field errors and pending states without exposing sensitive details.
- [ ] Q256 🟡 [Route Handlers] Create GET and POST Route Handlers for a frontend-specific BFF/API need.
- [ ] Q257 🟡 [Route Handlers] Parse query parameters and request bodies safely.
- [ ] Q258 🔴 [Route Handlers] Implement correct status codes, cache headers and error formats.
- [ ] Q259 🔴 [BFF] Build a Backend-for-Frontend endpoint that safely calls an external backend without exposing server secrets.
- [ ] Q260 🟡 [Metadata] Define static metadata for pages and layouts.
- [ ] Q261 🟡 [Metadata] Generate dynamic metadata for content detail pages.
- [ ] Q262 🟡 [SEO] Create canonical URLs, robots metadata and sitemap behavior.
- [ ] Q263 🟡 [SEO] Generate Open Graph and social preview images.
- [ ] Q264 🟡 [Assets] Optimize images using the current Next.js image component and remote image configuration.
- [ ] Q265 🟡 [Assets] Optimize fonts and avoid layout shifts caused by font loading.
- [ ] Q266 🟡 [Rendering] Compare static generation, dynamic rendering and incremental regeneration for different content.
- [ ] Q267 🔴 [Rendering] Choose an appropriate rendering strategy for a marketing page, dashboard, public catalogue and personalized feed.
- [ ] Q268 🟡 [Search params] Read and validate URL search parameters in server and client contexts.
- [ ] Q269 🔴 [Parallel routes] Use parallel routes for a realistic dashboard layout where independent sections are required.
- [ ] Q270 🔴 [Intercepting routes] Implement an intercepted modal route while preserving a shareable detail URL.
- [ ] Q271 🟡 [Templates] Compare layouts and templates and choose the right lifecycle behavior.
- [ ] Q272 🟡 [Error handling] Implement route-level error boundaries and retry behavior.
- [ ] Q273 🔴 [Error handling] Handle expected errors as returned state and reserve exceptions for unexpected failures.
- [ ] Q274 🟡 [Environment] Separate public and server-only environment variables.
- [ ] Q275 🔴 [Security] Prevent secrets and privileged server code from entering browser bundles.
- [ ] Q276 🔴 [Security] Verify authentication and authorization for server-rendered user data.
- [ ] Q277 🔴 [Security] Understand the security implications of Server Actions, cookies and cross-origin requests.
- [ ] Q278 🟡 [Deployment] Build and run a Next.js production build locally.
- [ ] Q279 🔴 [Deployment] Deploy a Next.js App Router app to a Node-compatible platform and verify streaming support.
- [ ] Q280 🔴 [Deployment] Compare managed platform deployment with self-hosted Node deployment.
- [ ] Q281 🔴 [Deployment] Explain shared caching/tag coordination requirements for multi-instance deployments.
- [ ] Q282 🟡 [Migration] Recognize Pages Router conventions in an existing codebase.
- [ ] Q283 🔴 [Migration] Migrate one feature from Pages Router to App Router with behavior preserved.
- [ ] Q284 🔴 [Architecture] Decide when a frontend requirement belongs in a Client Component, Server Component, Server Action or Route Handler.
- [ ] Q285 🟣 [Checkpoint] Build a content/workspace application with App Router, server data fetching, client interactivity, metadata, cache revalidation, loading/error boundaries and deployment.

# Phase 7 — Advanced Next.js application engineering (Q286–Q325)

**Expected skill:** Build secure, maintainable full-featured Next.js frontends and understand where frontend and backend responsibilities meet.

- [ ] Q286 🟡 [Authentication UX] Integrate the frontend with a backend session or token-based authentication contract.
- [ ] Q287 🔴 [Authentication] Implement login/logout flows with secure cookie/session expectations and correct redirects.
- [ ] Q288 🔴 [Authentication] Handle expired sessions, refresh failures and multiple tabs without redirect loops.
- [ ] Q289 🔴 [Authorization UX] Hide or disable controls based on permissions while preserving server-side authorization as the security boundary.
- [ ] Q290 🟡 [Protected routes] Protect personalized pages and avoid leaking user-specific cached content.
- [ ] Q291 🔴 [Multi-tenancy] Build organization/workspace switching with tenant context reflected in URLs and server requests.
- [ ] Q292 🔴 [Multi-tenancy] Prevent stale data from one workspace appearing after switching to another.
- [ ] Q293 🟡 [Forms] Build server-validated forms with progressive enhancement where appropriate.
- [ ] Q294 🔴 [Forms] Handle optimistic updates, server validation errors and revalidation consistently.
- [ ] Q295 🔴 [Forms] Build a multi-step application flow with draft saving and recoverability.
- [ ] Q296 🟡 [Search] Build search/filter/sort pages with shareable URL state.
- [ ] Q297 🔴 [Search] Implement debounced search without stale results or excessive requests.
- [ ] Q298 🔴 [Search] Combine server rendering with client-side interactive filters.
- [ ] Q299 🟡 [Pagination] Implement server-side cursor pagination and preserve navigation state.
- [ ] Q300 🔴 [Infinite scroll] Implement accessible infinite scrolling with an explicit load-more fallback.
- [ ] Q301 🟡 [Optimistic UX] Use optimistic updates for a low-risk action and define rollback behavior.
- [ ] Q302 🔴 [Mutations] Prevent duplicate submissions and maintain consistency after retries.
- [ ] Q303 🟡 [File UX] Implement upload progress, preview, retry and cancellation against a backend upload API.
- [ ] Q304 🔴 [Media UX] Build a media library with filtering, selection, metadata and responsive previews.
- [ ] Q305 🟡 [Realtime] Consume SSE or WebSocket updates from a backend service in a Next.js application.
- [ ] Q306 🔴 [Realtime] Reconcile real-time events with cached server data without duplicate or out-of-order updates.
- [ ] Q307 🟡 [Internationalization] Implement locale-aware routes and translated metadata.
- [ ] Q308 🔴 [Internationalization] Handle locale routing, fallback content and RTL layout in a production-like application.
- [ ] Q309 🟡 [Content] Implement MDX or a content pipeline for documentation or editorial pages.
- [ ] Q310 🔴 [Content] Design a searchable documentation site with navigation, versioning and SEO metadata.
- [ ] Q311 🟡 [Search engine] Add structured data where appropriate and validate rendered metadata.
- [ ] Q312 🔴 [BFF] Proxy selected backend requests while preserving authorization, timeout and error semantics.
- [ ] Q313 🔴 [Caching] Prevent user-specific data from being shared in public caches.
- [ ] Q314 🔴 [Caching] Design a cache invalidation strategy for content updates and related list/detail pages.
- [ ] Q315 🔴 [Architecture] Split a large Next.js application into feature modules with clear server/client boundaries.
- [ ] Q316 🔴 [Architecture] Avoid importing server-only data access code into client components.
- [ ] Q317 🔴 [Architecture] Create reusable layouts and route-level composition for a multi-workspace SaaS product.
- [ ] Q318 🔴 [Error UX] Build a global error-reporting interface that does not expose secrets or stack traces to end users.
- [ ] Q319 🔴 [Security] Review navigation redirects and prevent open-redirect vulnerabilities.
- [ ] Q320 🔴 [Security] Handle untrusted rich text and third-party embeds safely.
- [ ] Q321 🔴 [Performance] Analyze the client JavaScript bundle and move non-interactive work to the server when appropriate.
- [ ] Q322 🔴 [Performance] Reduce hydration work and unnecessary client component boundaries.
- [ ] Q323 🔴 [Testing] Test server-rendered routes, server actions and client interactions using the appropriate test layers.
- [ ] Q324 🔴 [Upgrade] Upgrade a Next.js application across a supported minor/major change using migration guides and regression tests.
- [ ] Q325 🟣 [Checkpoint] Build a multi-tenant SaaS frontend with authentication, permission-aware UI, search, filters, forms, uploads, real-time updates and reliable server/client separation.

# Phase 8 — Accessibility, SEO, performance and frontend security (Q326–Q360)

**Expected skill:** Make applications usable, discoverable, fast, resilient and safe on real devices and networks.

- [ ] Q326 🟡 [Accessibility] Run an automated accessibility audit and classify false positives versus genuine issues.
- [ ] Q327 🔴 [Accessibility] Perform keyboard-only testing of a complete product flow.
- [ ] Q328 🔴 [Accessibility] Test important screens with a screen reader and document user-impacting issues.
- [ ] Q329 🔴 [Accessibility] Audit dialogs, menus, tabs, comboboxes and live regions against WCAG 2.2 AA criteria.
- [ ] Q330 🟡 [Accessibility] Ensure focus visibility, target size, contrast and zoom behavior meet applicable criteria.
- [ ] Q331 🟡 [SEO] Inspect server-rendered HTML and verify title, description, canonical and social metadata.
- [ ] Q332 🟡 [SEO] Generate sitemap, robots rules and canonical URLs for dynamic content.
- [ ] Q333 🔴 [SEO] Fix duplicate content, pagination metadata and incorrect indexability behavior.
- [ ] Q334 🟡 [Performance] Measure LCP, INP and CLS on a representative page.
- [ ] Q335 🔴 [Performance] Identify and improve a poor LCP caused by hero images, fonts or server response.
- [ ] Q336 🔴 [Performance] Identify and improve poor INP caused by long tasks or expensive event handlers.
- [ ] Q337 🔴 [Performance] Fix CLS caused by images, embeds, fonts and dynamic content.
- [ ] Q338 🟡 [Performance] Use Lighthouse and DevTools traces to establish a reproducible baseline.
- [ ] Q339 🟡 [Performance] Optimize responsive images, formats, dimensions and loading priorities.
- [ ] Q340 🟡 [Performance] Lazy-load below-the-fold images and non-critical features.
- [ ] Q341 🔴 [Performance] Split large bundles and lazy-load expensive routes/widgets.
- [ ] Q342 🔴 [Performance] Identify expensive hydration and reduce unnecessary client-side JavaScript.
- [ ] Q343 🔴 [Performance] Establish performance budgets for JavaScript, images and route loading.
- [ ] Q344 🔴 [Performance] Compare real-user monitoring with synthetic lab measurements.
- [ ] Q345 🔴 [Performance] Run performance tests on throttled CPU/network profiles and lower-powered devices.
- [ ] Q346 🟡 [Browser security] Explain XSS risks and safely render untrusted text and rich content.
- [ ] Q347 🔴 [Browser security] Configure and test Content Security Policy for scripts, styles, images and API connections.
- [ ] Q348 🔴 [Browser security] Explain CSRF exposure in cookie-based frontend authentication and coordinate correct mitigations with the backend.
- [ ] Q349 🔴 [Browser security] Avoid storing long-lived sensitive tokens in insecure browser storage.
- [ ] Q350 🔴 [Browser security] Validate redirect destinations and prevent open redirects.
- [ ] Q351 🔴 [Browser security] Review third-party scripts, analytics tags and supply-chain risk.
- [ ] Q352 🔴 [Browser security] Avoid leaking secrets in source maps, public environment variables or client bundles.
- [ ] Q353 🔴 [Privacy] Implement consent-aware analytics and avoid collecting unnecessary personal data.
- [ ] Q354 🔴 [Reliability] Design graceful UI behavior for network loss, timeouts and partial service failures.
- [ ] Q355 🔴 [Reliability] Add retry controls that do not accidentally replay unsafe writes.
- [ ] Q356 🔴 [Compatibility] Test core flows across Chromium, Firefox and WebKit.
- [ ] Q357 🔴 [Compatibility] Identify and handle browser API support gaps using feature detection and progressive enhancement.
- [ ] Q358 🔴 [Production QA] Create a release checklist covering accessibility, SEO, Web Vitals, security and browser compatibility.
- [ ] Q359 🟣 [Audit] Perform a complete accessibility, performance and security audit of an existing production-style frontend.
- [ ] Q360 🟣 [Checkpoint] Improve an application to pass agreed WCAG 2.2 AA checks and achieve good Core Web Vitals using measured evidence, not guesswork.

# Phase 9 — Frontend testing, tooling and code quality (Q361–Q395)

**Expected skill:** Build reliable UI tests, validate interactions in real browsers and maintain quality as the application grows.

- [ ] Q361 🟢 [Testing] Set up Vitest in a React + Vite application.
- [ ] Q362 🟢 [Testing] Write unit tests for pure frontend utilities.
- [ ] Q363 🟡 [Testing] Configure JSDOM or an appropriate browser-like test environment.
- [ ] Q364 🟡 [RTL] Render a component using React Testing Library and query by accessible role/name.
- [ ] Q365 🟡 [RTL] Test a controlled form by user interactions rather than internal state inspection.
- [ ] Q366 🟡 [RTL] Test loading, empty, error and successful UI states.
- [ ] Q367 🟡 [RTL] Test keyboard operation and focus behavior of an interactive component.
- [ ] Q368 🟡 [RTL] Test async UI updates using accessible assertions and proper async utilities.
- [ ] Q369 🔴 [RTL] Mock network boundaries and test retry/error behavior without coupling tests to implementation details.
- [ ] Q370 🔴 [Testing] Test custom hooks and ensure subscriptions/timers are cleaned up.
- [ ] Q371 🔴 [Testing] Test reducer transitions and state-machine edge cases.
- [ ] Q372 🟡 [Playwright] Set up Playwright for Chromium, Firefox and WebKit.
- [ ] Q373 🟡 [Playwright] Write an end-to-end test for sign-up, login and a protected page.
- [ ] Q374 🟡 [Playwright] Test navigation, URL filters and browser back/forward behavior.
- [ ] Q375 🔴 [Playwright] Test file upload, validation and failure recovery.
- [ ] Q376 🔴 [Playwright] Mock a flaky network and verify loading, timeout and retry UX.
- [ ] Q377 🔴 [Playwright] Use isolated test data and avoid tests depending on execution order.
- [ ] Q378 🔴 [Visual testing] Add visual regression checks for high-value UI states.
- [ ] Q379 🔴 [Accessibility testing] Integrate automated accessibility assertions and manually verify complex widgets.
- [ ] Q380 🟡 [Storybook] Create stories for component variants and interactive states using the stable Storybook release.
- [ ] Q381 🔴 [Storybook] Add interaction tests and document accessibility requirements for shared components.
- [ ] Q382 🟡 [Tooling] Configure ESLint with React and TypeScript rules appropriate to the project.
- [ ] Q383 🟡 [Tooling] Configure formatting and import conventions without conflicting tools.
- [ ] Q384 🟡 [Tooling] Configure path aliases and consistent module boundaries.
- [ ] Q385 🔴 [Build] Inspect Vite production output and identify duplicate or unexpectedly large chunks.
- [ ] Q386 🔴 [Build] Configure environment variables separately for development, preview and production.
- [ ] Q387 🔴 [Build] Add CI checks for type checking, linting, unit tests and production build.
- [ ] Q388 🔴 [CI] Run Playwright smoke tests against a deployed preview environment.
- [ ] Q389 🔴 [CI] Configure test artifacts, screenshots, traces and failure reports.
- [ ] Q390 🔴 [Dependencies] Review dependency updates and security alerts before upgrading.
- [ ] Q391 🔴 [Debugging] Diagnose an intermittent hydration, route or browser-only error using reproducible steps.
- [ ] Q392 🔴 [Debugging] Reduce a complex UI bug to a minimal reproduction and write a regression test.
- [ ] Q393 🔴 [AI-assisted workflow] Review AI-generated frontend code for correctness, accessibility, security, performance and unnecessary dependencies.
- [ ] Q394 🔴 [Code review] Review a pull request for component design, state ownership, types, accessibility and test coverage.
- [ ] Q395 🟣 [Checkpoint] Create a CI-tested frontend repository with unit, component, accessibility and browser E2E coverage.

# Phase 10 — Frontend production architecture and deployment (Q396–Q420)

**Expected skill:** Organize and ship a maintainable frontend application, observe production behavior and evolve architecture without unnecessary complexity.

- [ ] Q396 🟡 [Architecture] Compare feature-based, route-based and layer-based frontend folder structures.
- [ ] Q397 🟡 [Architecture] Design clear boundaries between app shell, features, shared components and data access.
- [ ] Q398 🔴 [Architecture] Avoid circular dependencies and enforce import boundaries.
- [ ] Q399 🔴 [Architecture] Separate design-system primitives from product-specific components.
- [ ] Q400 🔴 [Architecture] Decide when a monolithic frontend should remain one application and when multiple apps/packages are justified.
- [ ] Q401 🟡 [Monorepo] Understand workspaces and shared UI packages in a monorepo.
- [ ] Q402 🔴 [Monorepo] Build and consume a shared component package with correct type and style exports.
- [ ] Q403 🟡 [Deployment] Deploy a Vite SPA to a static hosting platform with correct SPA fallback routing.
- [ ] Q404 🟡 [Deployment] Deploy a Next.js app to a platform that supports its required server and streaming features.
- [ ] Q405 🔴 [Deployment] Configure preview deployments and environment-specific API endpoints.
- [ ] Q406 🔴 [Deployment] Verify asset paths, caching headers and CDN behavior after deployment.
- [ ] Q407 🔴 [Deployment] Configure a Content Security Policy and security headers at the hosting layer where appropriate.
- [ ] Q408 🔴 [Observability] Add frontend error tracking with source maps handled safely.
- [ ] Q409 🔴 [Observability] Capture useful route, browser and release context without logging secrets or excessive personal data.
- [ ] Q410 🔴 [Observability] Measure Core Web Vitals from real users and segment by route/device where appropriate.
- [ ] Q411 🔴 [Observability] Build a dashboard for frontend errors, failed requests and performance regressions.
- [ ] Q412 🔴 [Reliability] Add a user-friendly fallback for backend outages and partial failures.
- [ ] Q413 🔴 [Reliability] Define how the UI behaves when the user refreshes during a pending mutation.
- [ ] Q414 🔴 [Reliability] Design safe browser persistence and migration for changing local data schemas.
- [ ] Q415 🔴 [Architecture] Compare SPA, SSR, SSG, streaming and hybrid rendering for five different product requirements.
- [ ] Q416 🔴 [Architecture] Compare Next.js App Router with React Router Framework Mode and explain their trade-offs.
- [ ] Q417 🔴 [Architecture] Evaluate whether a feature should be client-rendered, server-rendered or statically generated.
- [ ] Q418 🟣 [Architecture] Write a frontend architecture decision record (ADR) for a multi-tenant SaaS application.
- [ ] Q419 🟣 [Production readiness] Conduct a release review covering tests, accessibility, Web Vitals, security, deployment, monitoring and rollback.
- [ ] Q420 🟣 [Final assessment] Take a complex frontend requirement from brief to architecture, implementation, testing, deployment and measured post-release improvement without a step-by-step tutorial.

---

# Modern Frontend Project Track (P1–P18)

These are substantial portfolio projects, not extra question numbers. Build a few deeply rather than copying all projects from tutorials. Use the backend APIs from the separate Backend Engineering track where needed; mock API contracts during frontend-only exercises.

## P1 — Design System & Component Workbench

**Requirements:** tokens, light/dark themes, typography, buttons, inputs, dialogs, menus, tooltips, tables, variants, accessibility states and documentation.

**Skills:** React composition, TypeScript, Tailwind, accessibility, Storybook, visual testing.

**Milestones:** tokens → primitives → composite components → keyboard/screen-reader audit → stories/tests → published package or reusable workspace package.

## P2 — Developer Command Center

**Requirements:** command palette, keyboard shortcuts, pinned tools, recent actions, search, user preferences and responsive navigation.

**Skills:** React state, keyboard events, URL state, Zustand only where justified, accessibility and testing.

**Milestones:** shell → command registry → searchable palette → shortcut manager → persistence → E2E tests.

## P3 — API Explorer Interface

**Requirements:** request builder, headers, query parameters, JSON editor/viewer, response metadata, request history, environment switching and cancellation.

**Skills:** typed API client, forms, async state, error handling, syntax highlighting and secure secret handling.

**Milestones:** request editor → response panel → history → environment variables → cancellation/retry → tests.

## P4 — Git Repository Intelligence Dashboard

**Requirements:** repository search, activity timeline, filters, pagination, saved views, charts and shareable URLs.

**Skills:** API integration, TanStack Query, URL state, chart accessibility, caching and loading states.

**Milestones:** search → result pages → repository details → saved filters → charts → performance testing.

## P5 — Observability & Incident Dashboard

**Requirements:** logs, errors, latency charts, service status, filters, time ranges, drill-down and incident timeline.

**Skills:** data-heavy UI, tables, charts, URL state, virtualization, real-time updates and accessible data visualization.

**Milestones:** mock data → filter engine → timeline → detail views → real-time simulation → accessibility audit.

## P6 — Modern Analytics Workspace

**Requirements:** customizable dashboard, widgets, saved reports, date filters, export UI, role-aware controls and responsive grid.

**Skills:** component composition, drag/drop, state architecture, forms, charts and performance.

**Milestones:** dashboard shell → widget system → layout persistence → report builder → export flow → tests.

## P7 — Multi-Tenant SaaS Workspace Frontend

**Requirements:** organizations, workspace switcher, members, roles, invitations, billing screens, settings, audit history and protected routes.

**Skills:** Next.js App Router, authentication integration, permission-aware UI, server/client boundaries and API contracts.

**Milestones:** app shell → workspace routes → member management → permission-aware views → billing/settings → production deployment.

## P8 — AI Content Studio Frontend

**Requirements:** prompt workspace, generation history, asset gallery, job status, progress updates, usage meter and retry controls.

**Skills:** Next.js, forms, streaming/progress UX, optimistic UI, upload flows, error recovery and responsive design.

**Milestones:** studio UI → prompt form → generation-job UI → asset library → usage views → backend integration.

## P9 — Workflow Builder Interface

**Requirements:** nodes, edges, zoom/pan, node configuration, validation, execution preview, undo/redo and keyboard alternatives.

**Skills:** complex state, graph visualization, drag/drop, performance, accessibility and component architecture.

**Milestones:** canvas → node palette → connections → validation → history → execution view.

## P10 — Documentation & Learning Portal

**Requirements:** versioned docs, sidebar navigation, search, table of contents, code blocks, feedback and SEO metadata.

**Skills:** Next.js content architecture, MDX/content pipelines, metadata, accessibility and search UX.

**Milestones:** docs structure → content rendering → navigation → search → feedback → SEO/performance audit.

## P11 — Collaborative Project Room

**Requirements:** projects, tasks, members, comments, activity, presence, notifications and resilient reconnect UX.

**Skills:** real-time frontend, cache reconciliation, optimistic updates, permissions and testing.

**Milestones:** project UI → task board → comments → SSE/WebSocket updates → reconnect handling → E2E flows.

## P12 — Media Asset Management Workspace

**Requirements:** uploads, preview, metadata, folders, tags, bulk actions, image transformations and processing status.

**Skills:** file UX, upload progress, cancellation, virtualization, filters and Cloudinary/backend integration.

**Milestones:** asset grid → upload flow → metadata inspector → bulk operations → processing states → accessibility and performance.

## P13 — Financial Insights Dashboard (sandbox data only)

**Requirements:** transactions, spending breakdowns, budgets, time filters, export, accessible charts and clear data disclaimers.

**Skills:** forms, data visualization, localization, precision display and responsive tables.

**Milestones:** overview → transaction explorer → filters → charts → budget editor → tests.

## P14 — Customer Support Operations Console

**Requirements:** inbox, conversation timeline, customer profile, tags, assignment, keyboard shortcuts, saved replies and activity history.

**Skills:** data-heavy UI, optimistic updates, accessibility, state architecture and real-time events.

**Milestones:** queue → conversation detail → assignment → search/filter → real-time update → E2E tests.

## P15 — Search & Discovery Experience

**Requirements:** faceted search, filters, sorting, query suggestions, result highlighting, saved searches and URL-addressable state.

**Skills:** search UX, debouncing, URL state, pagination, server-state cache and performance.

**Milestones:** search form → results → facets → suggestions → saved search → performance evaluation.

## P16 — Feature Flag & Experiment Console

**Requirements:** flags, environments, rollout percentages, targeting rules, audit history and preview mode.

**Skills:** complex forms, validation, permission-aware UI, tables, state machines and optimistic updates.

**Milestones:** flag table → editor → targeting rules → preview → audit history → access tests.

## P17 — Frontend Performance Lab

**Requirements:** deliberately slow pages, large bundles, layout shifts, expensive lists, images and interaction-heavy components; document before/after results.

**Skills:** DevTools, Lighthouse, Core Web Vitals, code splitting, virtualization, image optimization and real-user monitoring.

**Milestones:** baseline → identify bottlenecks → fix → measure on throttled devices → regression budget → report.

## P18 — Final Capstone: PostForge Frontend

**Requirements:** polished AI-media platform frontend with public marketing pages, authenticated workspace, generation studio, asset library, project/workflow views, analytics, billing screens, notifications and settings.

**Skills:** React, TypeScript, Next.js App Router, design system, server/client composition, API contracts, authentication UX, TanStack Query where appropriate, accessibility, SEO, performance, tests and deployment.

**Milestones:**
1. Define product journeys, routes and component architecture.
2. Build the design system and responsive app shell.
3. Implement public pages, metadata and SEO.
4. Implement authenticated workspace and permission-aware navigation.
5. Build generation, job-progress and media-library experiences.
6. Integrate backend APIs and resilient async states.
7. Add tests, accessibility checks and browser E2E coverage.
8. Measure Core Web Vitals and fix the largest user-facing bottlenecks.
9. Deploy preview and production environments with monitoring.
10. Write architecture notes, README, test instructions and a release review.

---

# Phase gates and mastery criteria

| Gate | Must be able to do independently |
|---|---|
| Gate 0 — Foundations | Build a responsive, semantic static page and debug it in DevTools. |
| Gate 1 — React core | Build component-driven interfaces with correct props, state, forms, lists and events. |
| Gate 2 — React state | Choose state ownership, write custom hooks and handle async UI without effect loops or stale state. |
| Gate 3 — TypeScript | Model component/API contracts and eliminate unsafe `any` in the feature being built. |
| Gate 4 — SPA data | Build routes, URL state, server-state fetching, forms, mutations and error handling. |
| Gate 5 — UI quality | Build accessible reusable components and document a mini design system. |
| Gate 6 — Next.js | Explain and implement server/client boundaries, routing, caching, streaming, actions and metadata. |
| Gate 7 — Advanced app | Build a secure, multi-tenant frontend with reliable forms, uploads and real-time updates. |
| Gate 8 — Quality | Test user journeys, meet agreed accessibility checks and demonstrate measured performance improvements. |
| Gate 9 — Production | Deploy, monitor, debug and maintain a frontend application with a documented architecture. |

## Recommended study strategy

This roadmap starts **after JavaScript Q1–Q520**, not alongside it as a competing primary track. Keep building HTML/CSS/Tailwind interfaces in parallel with JavaScript study, as already planned.

Once this frontend track starts:

1. Learn React fundamentals using a standalone Vite application.
2. Add TypeScript after JavaScript is comfortable; use strict mode and type real component/API boundaries.
3. Learn routing, forms, data fetching and state architecture in a realistic SPA.
4. Learn Next.js App Router after React is solid.
5. Build projects progressively; do not wait until all questions are complete to build.
6. Add accessibility, testing, performance and security checks to every serious project.
7. Keep DSA and the AI Engineering roadmap as separate future tracks. Neither is a prerequisite for learning React/Next.js.

### Suggested weekly balance once the frontend track begins

- 55–65%: concepts and numbered questions.
- 25–35%: project implementation.
- 10%: revision, testing and debugging.

This is a flexible starting split, not a fixed schedule. Increase project time when a phase introduces a substantial application feature.

## Completion standard

You are ready to move on when you can independently design, implement, test, deploy and maintain at least two substantial frontend applications; explain the trade-offs behind state, rendering and data-fetching choices; meet practical accessibility requirements; diagnose performance with real measurements; and debug issues without needing a step-by-step tutorial.

Question completion is evidence of practice, not proof of expertise. The portfolio projects, tests, debugging history and ability to explain architectural decisions are the stronger proof.

---

# Official research references

The following official documentation and release material informed the roadmap. Verify current compatibility again when you actually begin the track, because the ecosystem continues to change.

## React

- [React documentation](https://react.dev/learn)
- [React versions and release history](https://react.dev/versions)
- [React 19.3 release](https://react.dev/blog/2026/09/09/react-19-3)
- [React Compiler introduction](https://react.dev/learn/react-compiler/introduction)
- [React useMemo reference and compiler guidance](https://react.dev/reference/react/useMemo)

## Next.js

- [Next.js documentation](https://nextjs.org/docs)
- [App Router](https://nextjs.org/docs/app)
- [Server and Client Components](https://nextjs.org/docs/app/getting-started/server-and-client-components)
- [Caching and Cache Components](https://nextjs.org/docs/app/api-reference/config/next-config-js/cacheComponents)
- [Metadata and Open Graph images](https://nextjs.org/docs/app/getting-started/metadata-and-og-images)
- [Deployment to platforms](https://nextjs.org/docs/app/guides/deploying-to-platforms)
- [Next.js support policy](https://nextjs.org/support-policy)

## TypeScript and tooling

- [TypeScript documentation and handbook](https://www.typescriptlang.org/docs/)
- [TypeScript 6.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)
- [TypeScript 7.0 announcement](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- [Vite 8 release announcement](https://vite.dev/blog/announcing-vite8.html)
- [Vite blog and release updates](https://vite.dev/blog)
- [Tailwind CSS documentation](https://tailwindcss.com/docs)
- [Tailwind CSS 4.3 release updates](https://tailwindcss.com/blog)

## Routing, state and data

- [React Router modes](https://reactrouter.com/start/modes)
- [TanStack Query](https://tanstack.com/query/latest/docs/framework/react/overview)
- [Zustand documentation](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)
- [React Hook Form](https://react-hook-form.com/get-started)
- [Zod documentation](https://zod.dev/)

## Testing and component systems

- [Vitest documentation](https://vitest.dev/guide/)
- [Vitest browser mode](https://vitest.dev/guide/browser/)
- [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/)
- [Playwright documentation](https://playwright.dev/docs/intro)
- [Playwright writing tests](https://playwright.dev/docs/writing-tests)
- [Storybook releases and support policy](https://storybook.js.org/docs/releases)

## Accessibility, performance and browser security

- [W3C Web Content Accessibility Guidelines (WCAG) 2.2](https://www.w3.org/TR/wcag/)
- [Google Core Web Vitals](https://developers.google.com/search/docs/appearance/core-web-vitals)
- [MDN Web Performance](https://developer.mozilla.org/en-US/docs/Web/Performance)
- [MDN Lazy Loading](https://developer.mozilla.org/en-US/docs/Web/Performance/Guides/Lazy_loading)
- [MDN Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP)

---

**End of Frontend Engineering Mastery Roadmap.**

Some Missing Topics

Bro, tumhara review valid hai. Main is assessment se agree karta hoon. Frontend roadmap ko dobara zero se redesign karne ki zarurat nahi, bas 4 additions karni chahiye.
Frontend roadmap mein ye additions honi chahiye

| Missing topic | Kya cover karenge |
| --- | --- |
| Redux Toolkit | Store, slices, reducers, async thunks, RTK Query |
| Axios | Interceptors, cancellation, error handling, request configuration |
| Git & GitHub | Branches, merge, rebase, pull requests, conflict resolution |
| Jest | Unit testing, mocks, async tests, React testing |

Ek important distinction:

- Redux Toolkit: Zustand ke alternatives aur Redux-based existing projects samajhne ke liye.
- Axios: Fetch primary rahega, Axios bhi practical experience ke liye.
- Jest: Vitest primary rahega, Jest ka separate practical exposure bhi.
- Git/GitHub: Isko early phase mein rakhna chahiye, optional advanced topic nahi.

Job-ready vs advanced
Tumhare assessment se ye separation bhi sahi hai:

Pehle job-ready skills: React, TypeScript, routing, forms, API integration, state management, testing, basic Next.js.

Baad mein advanced: Advanced Next.js, rendering optimization, architecture, advanced performance aur complex testing.