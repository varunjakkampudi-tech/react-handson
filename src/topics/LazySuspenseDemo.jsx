// Topic: Lazy Loading & Suspense — code-split a component, show a fallback while it loads.
import { Component, lazy, Suspense, useState } from "react";

// React starts the dynamic import when this component first renders.
const HeavyPanel = lazy(() => import("./HeavyPanel.jsx"));

class PanelErrorBoundary extends Component {
  state = { loadFailed: false };

  static getDerivedStateFromError() {
    return { loadFailed: true };
  }

  render() {
    if (!this.state.loadFailed) return this.props.children;

    // React.lazy caches a rejected import for this document. Reloading the
    // current lesson starts a new document and allows a fresh request.
    return (
      <div className="card">
        <p role="alert">The panel could not load. Check your connection, then reload this lesson.</p>
        <button type="button" onClick={() => window.location.reload()}>Reload lesson</button>
      </div>
    );
  }
}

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
        <PanelErrorBoundary>
          <Suspense fallback={<div className="card" role="status">Loading chunk...</div>}>
            <HeavyPanel />
          </Suspense>
        </PanelErrorBoundary>
      )}
    </>
  );
}
