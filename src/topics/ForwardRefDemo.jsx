// Topic: forwardRef & useImperativeHandle — expose an imperative API from a child component.
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

const FancyInput = forwardRef(function FancyInput(props, ref) {
  const inputRef = useRef(null);
  // Expose a CUSTOM, limited API to the parent instead of the raw DOM node.
  useImperativeHandle(ref, () => ({
    focus: () => inputRef.current.focus(),
    clear: () => { inputRef.current.value = ""; },
  }));
  return <input ref={inputRef} {...props} />;
});

export default function ForwardRefDemo() {
  const fancyRef = useRef(null);
  const [log, setLog] = useState([]);

  return (
    <>
      <h2>forwardRef & useImperativeHandle <span className="tag">topic</span></h2>
      <div className="card">
        <FancyInput ref={fancyRef} placeholder="type something..." />
        <div style={{ marginTop: 8 }}>
          <button onClick={() => { fancyRef.current.focus(); setLog((l) => [...l, "focus() called"]); }}>Focus</button>{" "}
          <button onClick={() => { fancyRef.current.clear(); setLog((l) => [...l, "clear() called"]); }}>Clear</button>
        </div>
        <p>The parent only sees <code>focus()</code>/<code>clear()</code> — not the raw DOM node —
        so the child controls exactly what's exposed.</p>
        <pre className="output">{log.join("\n") || "(no actions yet)"}</pre>
      </div>
    </>
  );
}
