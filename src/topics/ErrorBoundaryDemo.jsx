// Topic: Error Boundaries — catch render errors in a subtree, show a fallback UI.
import { Component, useState } from "react";

class ErrorBoundary extends Component {
  state = { hasError: false, message: "" };

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error.message };
  }

  componentDidCatch(error, info) {
    console.error("ErrorBoundary caught:", error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return <div className="card" style={{ borderColor: "#dc2626" }}>Something broke: {this.state.message}</div>;
    }
    return this.props.children;
  }
}

function Bomb() {
  throw new Error("💥 simulated render crash");
}

export default function ErrorBoundaryDemo() {
  const [showBomb, setShowBomb] = useState(false);
  return (
    <>
      <h2>Error Boundaries <span className="tag">topic</span></h2>
      <div className="card">
        <button onClick={() => setShowBomb(true)}>Render a component that throws</button>
        <p style={{ marginTop: 8 }}>
          Error boundaries only catch errors during <b>rendering</b>, lifecycle methods, and
          constructors — NOT errors in event handlers (use try/catch there) or async code.
        </p>
      </div>
      <ErrorBoundary>
        {showBomb ? <Bomb /> : <div className="card">Nothing has crashed yet.</div>}
      </ErrorBoundary>
    </>
  );
}
