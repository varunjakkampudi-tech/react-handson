# React Hands-On

Runnable, topic-by-topic companion code for the [React guide](https://varunjakkampudi-tech.github.io/training/react.html) in the [Tech Learning Library](https://github.com/varunjakkampudi-tech/training).

One Vite + React app. Pick a topic in the lesson navigation to run its example, then edit the corresponding component in `src/topics/` to experiment.

## Run the local lab

Use Node.js 22 and npm to match [CI](.github/workflows/ci.yml).

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. The configured development port is 5174. Start with [JSX](src/topics/JsxBasics.jsx), then use [state and events](src/topics/StateEvents.jsx) and [forms](src/topics/Forms.jsx) to trace how input becomes rendered state.

[The entry point](src/main.jsx) mounts [the app](src/App.jsx). The app reads the selected topic from the URL fragment. Copy a lesson URL such as `/#forms`, reload it, or use browser Back and Forward to move between lessons. Edit a component in `src/topics/` and Vite refreshes the preview.

Use `npm test` to run the reducer and topic URL regression checks and `npm run build` for the static bundle. `npm run preview` serves a successful build. Pull requests and pushes to `master` run the same test and build checks in GitHub Actions; the workflow uses pinned actions and read-only repository permission.

The Portals lesson keeps `createPortal` for DOM placement and uses the native
dialog for keyboard focus and dismissal. The Forms lesson gives both input
models native labels, submits by keyboard and announces the result through a
live status. In the Error Boundaries lesson (`/#error-boundary`), a render error
shows a local fallback. Reset clears the simulated cause and remounts the
boundary without leaving the lesson or moving keyboard focus off the action.
The [useRef lesson](src/topics/UseRefDemo.jsx) keeps the visible draft in state and
uses refs for a non-rendered snapshot and input focus. It accesses
`ref.current` in event handlers, not during render, as recommended by
[React’s useRef reference](https://react.dev/reference/react/useRef).
CI checks these interactions in a real browser. To run them locally, build first, install Chromium with
`npm exec -- playwright install chromium`, then run `npm run test:browser`.

## How a lesson runs

```mermaid
flowchart TD
    accTitle: React Hands-On runtime
    accDescr: The entry mounts the app, which selects a lesson from the URL fragment. The Suspense lesson fetches a panel only on request. A failed load stays inside the lesson and offers a reload.
    Entry["main.jsx mounts App"] --> Shell["App reads the fragment"]
    Shell --> Lesson["Render the selected lesson"]
    Lesson -->|In the Suspense lesson| Button["Load heavy panel"]
    Button --> Pending["Suspense shows loading status"]
    Pending -->|Import resolves| Panel["Render HeavyPanel"]
    Pending -->|Import rejects| Error["Show alert and Reload lesson"]
```

[The fragment resolver](src/topic-navigation.js) uses JSX when the fragment is absent or unknown, without rewriting the URL. In the [Suspense lesson](src/topics/LazySuspenseDemo.jsx), opening the lesson alone does not fetch [the panel](src/topics/HeavyPanel.jsx). The load button triggers the import. If it fails, the local error boundary leaves lesson navigation usable. **Reload lesson** reloads the current URL so the panel can be requested again.

## Forms lab preview

![Forms is selected in the lesson sidebar. The page shows two named inputs, a submit button, and both submitted values.](docs/forms-lab-preview.png)

This screenshot shows the local built app on the Forms lesson after a keyboard submission with sample text. To try it, open `/#forms` on the local preview, type in both fields, then press **Enter**. The first field reads React state, the second reads the browser input through a ref, and the submitted-values panel shows both.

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
