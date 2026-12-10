// Topic: Lazy Loading & Suspense — code-split a component, show a fallback while it loads.
import { lazy, Suspense, useState } from "react";

// React starts the dynamic import when this component first renders.
const HeavyPanel = lazy(() => import("./HeavyPanel.jsx"));

export default function LazySuspenseDemo() {
  const [show, setShow] = useState(false);
  return (
    <>
      <h2>Lazy Loading & Suspense <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setShow(true)}>Load heavy panel</button>
        <p>This example uses <code>lazy(() =&gt; import("./HeavyPanel.jsx"))</code> —
        the bundler splits it into its own chunk, fetched only when needed.</p>
      </div>
      {show && (
        <Suspense fallback={<div className="card" role="status">Loading chunk...</div>}>
          <HeavyPanel />
        </Suspense>
      )}
    </>
  );
}
