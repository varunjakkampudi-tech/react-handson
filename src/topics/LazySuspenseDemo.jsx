// Topic: Lazy Loading & Suspense — code-split a component, show a fallback while it loads.
import { lazy, Suspense, useState } from "react";

// React.lazy + dynamic import() means this component's code isn't downloaded
// until it's actually rendered — smaller initial bundle.
const HeavyPanel = lazy(() =>
  new Promise((resolve) => {
    setTimeout(() => resolve({
      default: () => <div className="card">Heavy panel loaded! (simulated 800ms chunk download)</div>,
    }), 800);
  })
);

export default function LazySuspenseDemo() {
  const [show, setShow] = useState(false);
  return (
    <>
      <h2>Lazy Loading & Suspense <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setShow(true)}>Load heavy panel</button>
        <p>In a real app: <code>const HeavyPanel = lazy(() =&gt; import("./HeavyPanel"))</code> —
        the bundler splits it into its own chunk, fetched only when needed.</p>
      </div>
      {show && (
        <Suspense fallback={<div className="card">Loading chunk...</div>}>
          <HeavyPanel />
        </Suspense>
      )}
    </>
  );
}
