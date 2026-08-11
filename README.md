# React Hands-On

Runnable, topic-by-topic companion code for the [React guide](https://varunjakkampudi-tech.github.io/training/react.html) in the [Tech Learning Library](https://github.com/varunjakkampudi-tech/training).

One Vite + React app. Every topic is its own component under `src/topics/` — pick one from the sidebar to see it live and editable.

## Running

```bash
npm install
npm run dev
# open http://localhost:5174
```

## Topics

| Component | Topic |
|---|---|
| `JsxBasics.jsx` | JSX expressions, fragments, what JSX compiles to |
| `ComponentsProps.jsx` | Function components, props, `children` |
| `StateEvents.jsx` | `useState`, functional updater, event handlers |
| `ConditionalLists.jsx` | Ternaries/`&&`, list rendering, keys |
| `Forms.jsx` | Controlled vs uncontrolled inputs |
| `LiftingState.jsx` | Composition, lifting shared state to a common parent |
| `ContextApiDemo.jsx` | `createContext`/`useContext`, avoiding prop-drilling |
| `UseEffectDemo.jsx` | Effects, cleanup, dependency array, stale-closure guard |
| `UseRefDemo.jsx` | Mutable refs that don't trigger re-renders, DOM access |
| `UseMemoCallback.jsx` | Memoizing a value vs memoizing a function |
| `UseReducerDemo.jsx` | Reducer-based state for complex transitions |
| `CustomHooks.jsx` | Extracting reusable logic (`useWindowWidth`, `useToggle`) |
| `ForwardRefDemo.jsx` | `forwardRef` + `useImperativeHandle` |
| `PortalsDemo.jsx` | Rendering outside the parent DOM hierarchy (modals) |
| `ErrorBoundaryDemo.jsx` | Catching render errors with a class-based boundary |
| `LazySuspenseDemo.jsx` | `React.lazy` + `Suspense` code-splitting |
| `HocRenderProps.jsx` | Higher-order components & render props (pre-hooks patterns) |
| `ReactRouterDemo.jsx` | Nested routes, `useParams`, `<Outlet/>`, `useNavigate` |

> Redux Toolkit / RTK Query are covered in depth in the separate [`react-redux-vite-practice`](https://github.com/varunjakkampudi-tech/react-redux-vite-practice) repo.
