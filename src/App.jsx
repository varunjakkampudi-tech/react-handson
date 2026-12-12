import { useSyncExternalStore } from "react";
import { resolveTopicId } from "./topic-navigation.js";

import JsxBasics from "./topics/JsxBasics.jsx";
import ComponentsProps from "./topics/ComponentsProps.jsx";
import StateEvents from "./topics/StateEvents.jsx";
import ConditionalLists from "./topics/ConditionalLists.jsx";
import Forms from "./topics/Forms.jsx";
import LiftingState from "./topics/LiftingState.jsx";
import ContextApiDemo from "./topics/ContextApiDemo.jsx";
import UseEffectDemo from "./topics/UseEffectDemo.jsx";
import UseRefDemo from "./topics/UseRefDemo.jsx";
import UseMemoCallback from "./topics/UseMemoCallback.jsx";
import UseReducerDemo from "./topics/UseReducerDemo.jsx";
import CustomHooks from "./topics/CustomHooks.jsx";
import ForwardRefDemo from "./topics/ForwardRefDemo.jsx";
import PortalsDemo from "./topics/PortalsDemo.jsx";
import ErrorBoundaryDemo from "./topics/ErrorBoundaryDemo.jsx";
import LazySuspenseDemo from "./topics/LazySuspenseDemo.jsx";
import HocRenderProps from "./topics/HocRenderProps.jsx";
import ReactRouterDemo from "./topics/ReactRouterDemo.jsx";

const TOPICS = [
  { id: "jsx", label: "JSX", Component: JsxBasics },
  { id: "components-props", label: "Components & Props", Component: ComponentsProps },
  { id: "state-events", label: "State & Events", Component: StateEvents },
  { id: "conditional-lists", label: "Conditional Rendering & Lists", Component: ConditionalLists },
  { id: "forms", label: "Forms", Component: Forms },
  { id: "lifting-state", label: "Composition & Lifting State", Component: LiftingState },
  { id: "context", label: "Context API", Component: ContextApiDemo },
  { id: "useeffect", label: "useEffect", Component: UseEffectDemo },
  { id: "useref", label: "useRef", Component: UseRefDemo },
  { id: "usememo-usecallback", label: "useMemo & useCallback", Component: UseMemoCallback },
  { id: "usereducer", label: "useReducer", Component: UseReducerDemo },
  { id: "custom-hooks", label: "Custom Hooks", Component: CustomHooks },
  { id: "forwardref", label: "forwardRef & useImperativeHandle", Component: ForwardRefDemo },
  { id: "portals", label: "Portals", Component: PortalsDemo },
  { id: "error-boundary", label: "Error Boundaries", Component: ErrorBoundaryDemo },
  { id: "lazy-suspense", label: "Lazy Loading & Suspense", Component: LazySuspenseDemo },
  { id: "hoc-render-props", label: "HOC & Render Props", Component: HocRenderProps },
  { id: "react-router", label: "React Router", Component: ReactRouterDemo },
];

const topicIds = TOPICS.map(({ id }) => id);

function subscribeToHash(onChange) {
  window.addEventListener("hashchange", onChange);
  return () => window.removeEventListener("hashchange", onChange);
}

function getTopicId() {
  return resolveTopicId(window.location.hash, topicIds);
}

function getDefaultTopicId() {
  return topicIds[0];
}

export default function App() {
  const activeId = useSyncExternalStore(subscribeToHash, getTopicId, getDefaultTopicId);
  const active = TOPICS.find((t) => t.id === activeId);

  return (
    <>
      <nav className="topics" aria-label="React lessons">
        <h1>React Hands-On</h1>
        {TOPICS.map((t) => (
          <a
            key={t.id}
            href={`#${t.id}`}
            className={t.id === activeId ? "active" : ""}
            aria-current={t.id === activeId ? "location" : undefined}
          >
            {t.label}
          </a>
        ))}
      </nav>
      <main className="content">
        <active.Component />
      </main>
    </>
  );
}
