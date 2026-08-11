// Topic: useRef — a mutable box that persists across renders WITHOUT causing a re-render.
import { useEffect, useRef, useState } from "react";

export default function UseRefDemo() {
  const inputRef = useRef(null);
  const renderCount = useRef(0);
  const [text, setText] = useState("");

  renderCount.current++; // mutating a ref does NOT trigger a re-render

  useEffect(() => {
    inputRef.current.focus(); // direct DOM access via ref
  }, []);

  return (
    <>
      <h2>useRef <span className="tag">topic</span></h2>
      <div className="card">
        <input ref={inputRef} value={text} onChange={(e) => setText(e.target.value)} placeholder="auto-focused on mount" />
        <p>This component has rendered <b>{renderCount.current}</b> times — updating this
        number itself does NOT cause an extra render (unlike state).</p>
      </div>
    </>
  );
}
