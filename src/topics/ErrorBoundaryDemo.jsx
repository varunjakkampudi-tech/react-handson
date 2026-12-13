// Topic: Error Boundaries — catch render errors in a subtree, show a fallback UI.
import { Component, useState } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="card" role="alert">The example component crashed.</div>;
    }
    return this.props.children;
  }
}

function Bomb() {
  throw new Error("💥 simulated render crash");
}

export default function ErrorBoundaryDemo() {
  const [showBomb, setShowBomb] = useState(false);
  const [boundaryVersion, setBoundaryVersion] = useState(0);

  function runAction() {
    if (showBomb) {
      // Remove the cause before remounting the boundary. Only its subtree resets.
      setShowBomb(false);
      setBoundaryVersion((version) => version + 1);
    } else {
      setShowBomb(true);
    }
  }

  return (
    <>
      <h2>Error Boundaries <span className="tag">topic</span></h2>
      <div className="card">
        <button type="button" onClick={runAction}>
          {showBomb ? "Reset example" : "Render a component that throws"}
        </button>
        <p style={{ marginTop: 8 }}>
          Error boundaries only catch errors during <b>rendering</b>, lifecycle methods, and
          constructors in their descendants — not errors thrown directly in event handlers
          or asynchronous callbacks. Reset removes the simulated cause and mounts a fresh
          boundary without reloading this lesson.
        </p>
      </div>
      <ErrorBoundary key={boundaryVersion}>
        {showBomb ? <Bomb /> : <div className="card">Nothing has crashed yet.</div>}
      </ErrorBoundary>
    </>
  );
}
